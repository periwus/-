"""살림픽 스튜디오 - 상품 쇼츠 자동화 웹 앱 (서버)

실행: py -m uvicorn studio.server:app --port 8765   (또는 '살림픽_스튜디오_실행.bat')
PC에서 돌고, 화면은 브라우저(http://localhost:8765)로 봅니다.
"""
from __future__ import annotations

import contextlib
import json
import queue
import re
import shutil
import threading
import time
import traceback
import types
import uuid
from urllib.parse import quote
from pathlib import Path

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from shortsmaker import fonts, research, threads, tts, youtube
from shortsmaker.pipeline import OWN_VOICE_DIR, OWN_VOICE_EXT, make_short, slug
from shortsmaker.product import _num, from_dict, from_url
from shortsmaker.script import FORMS, Script, make_script, polish

ROOT = Path(__file__).resolve().parent.parent
MY, OUT, STATIC = ROOT / "my", ROOT / "output", Path(__file__).resolve().parent / "static"
VOICE_DIR = ROOT / "output_voice_test"
for d in (MY, OUT, VOICE_DIR):
    d.mkdir(exist_ok=True)

app = FastAPI(title="살림픽 스튜디오")
app.mount("/media/my", StaticFiles(directory=MY), name="my")
app.mount("/media/out", StaticFiles(directory=OUT), name="out")
app.mount("/media/voice", StaticFiles(directory=VOICE_DIR), name="voice")
app.mount("/static", StaticFiles(directory=STATIC), name="static")

_font = None


def font() -> str:
    global _font
    if not _font:
        _font = fonts.find_font()
    return _font


# ------------------------------------------------------------------ 작업 큐 (한 번에 하나씩)
JOBS: dict[str, dict] = {}
_q: queue.Queue = queue.Queue()


class _JobLog:
    def __init__(self, job):
        self.job = job

    def write(self, s):
        for line in s.splitlines():
            line = line.rstrip()
            if not line:
                continue
            self.job["log"].append(line)
            m = re.search(r"장면 (\d+)/(\d+)", line)
            if m:
                self.job["progress"] = int(int(m.group(1)) / int(m.group(2)) * 90)
            if "업로드" in line and "%" in line:
                self.job["progress"] = min(95, self.job["progress"] + 5)

    def flush(self):
        pass


def _worker():
    while True:
        job, fn = _q.get()
        job.update(status="running", started=time.time())
        try:
            with contextlib.redirect_stdout(_JobLog(job)):
                job["result"] = fn()
            job.update(status="done", progress=100)
        except Exception as e:  # 화면에 그대로 보여 준다
            job.update(status="error", error=str(e))
            job["log"].append(traceback.format_exc().splitlines()[-1])
        finally:
            job["ended"] = time.time()


threading.Thread(target=_worker, daemon=True).start()


def submit(kind: str, label: str, fn) -> dict:
    job = {"id": uuid.uuid4().hex[:10], "kind": kind, "label": label, "status": "queued",
           "progress": 0, "log": [], "result": None, "error": None, "created": time.time()}
    JOBS[job["id"]] = job
    _q.put((job, fn))
    return job


# ------------------------------------------------------------------ 도우미
def pfile(s: str) -> Path:
    f = MY / f"{s}.json"
    if not f.exists():
        raise HTTPException(404, "상품이 없어요")
    return f


def product_jsons() -> list[Path]:
    """my/의 상품 파일 (이름이 _로 시작하는 파일은 상품이 아님)."""
    return [f for f in MY.glob("*.json") if not f.name.startswith("_")]


def load_raw(s: str) -> dict:
    return json.loads(pfile(s).read_text(encoding="utf-8"))


def media_url(path: str) -> str:
    return path if path.startswith("http") else f"/media/my/{path}"


def product_summary(f: Path) -> dict:
    raw = json.loads(f.read_text(encoding="utf-8"))
    s = f.stem
    od = OUT / s
    vids = [v for v in od.glob("*.mp4") if not v.name.endswith("_nobgm.mp4")] if od.exists() else []
    res = od / "upload_result.json"
    status = "uploaded" if res.exists() else "video" if vids else "script" if (od / "script.json").exists() else "draft"
    thumb = (f"/media/out/{s}/thumbnail.jpg?t={int((od / 'thumbnail.jpg').stat().st_mtime)}"
             if (od / "thumbnail.jpg").exists() else
             media_url(raw["images"][0]) if raw.get("images") else None)
    return {"slug": s, "name": raw.get("name", s), "price": raw.get("price", ""), "link_no": raw.get("link_no", ""),
            "status": status, "thumb": thumb, "updated": f.stat().st_mtime,
            "drama": bool(raw.get("drama")), "n_images": len(raw.get("images", [])),
            "n_clips": len(raw.get("clips", [])) + len(raw.get("drama", []))}


# ------------------------------------------------------------------ 화면
@app.get("/")
def index():
    return FileResponse(STATIC / "index.html")


@app.get("/api/status")
def status():
    try:
        font()
        font_ok = True
    except Exception:
        font_ok = False
    prods = [product_summary(f) for f in product_jsons()]
    return {
        "ffmpeg": shutil.which("ffmpeg") is not None, "font": font_ok,
        "client_secret": (ROOT / "client_secret.json").exists(), "token": (ROOT / "token.json").exists(),
        "channel_id": youtube.expected_channel(types.SimpleNamespace(expect_channel=None)),
        "counts": {k: sum(p["status"] == k for p in prods) for k in ("draft", "script", "video", "uploaded")},
        "total": len(prods), "forms": FORMS, "voices": {k: list(v) for k, v in tts.PRESETS.items()},
    }


# ------------------------------------------------------------------ 상품
class ProductIn(BaseModel):
    name: str
    price: str = ""
    original_price: str = ""
    features: list[str] = []
    pain: str = ""
    target: str = ""
    link: str = ""
    link_no: str = ""
    story: str = ""
    numbers: list[str] = []
    images: list[str] | None = None
    clips: list[str] | None = None
    drama: list[dict] | None = None


@app.get("/api/products")
def products():
    return sorted((product_summary(f) for f in product_jsons()), key=lambda p: -p["updated"])


@app.get("/api/products/{s}")
def product(s: str):
    raw = load_raw(s)
    raw["slug"] = s
    raw["image_urls"] = [media_url(x) for x in raw.get("images", [])]
    raw["clip_urls"] = [media_url(x) for x in raw.get("clips", [])]
    raw["drama_urls"] = [media_url(d["clip"]) for d in raw.get("drama", [])]
    return raw


@app.post("/api/products")
def save_product(p: ProductIn, old_slug: str | None = None):
    if not p.name.strip():
        raise HTTPException(400, "상품명을 넣어 주세요")
    s = slug(p.name)
    raw = load_raw(old_slug) if old_slug and (MY / f"{old_slug}.json").exists() else {}
    data = p.model_dump()
    for k in ("images", "clips", "drama"):
        if data[k] is None:
            data[k] = raw.get(k, [])
    data["features"] = [x.strip() for x in data["features"] if x.strip()]
    data["numbers"] = [x.strip() for x in data["numbers"] if x.strip()]
    for k in ("price", "original_price"):  # 9900 → 9,900
        n = _num(data[k])
        data[k] = f"{n:,}" if n is not None else data[k]
    raw.update({k: (v.strip() if isinstance(v, str) else v) for k, v in data.items()})
    (MY / f"{s}.json").write_text(json.dumps(raw, ensure_ascii=False, indent=2), encoding="utf-8")
    if old_slug and old_slug != s:
        (MY / f"{old_slug}.json").unlink(missing_ok=True)
    return {"slug": s}


@app.post("/api/products/{s}/media")
async def add_media(s: str, kind: str = Form(...), files: list[UploadFile] = File(...)):
    if kind not in ("images", "clips", "drama"):
        raise HTTPException(400, "kind")
    raw = load_raw(s)
    folder = MY / s
    folder.mkdir(exist_ok=True)
    for f in files:
        name = Path(f.filename).name
        (folder / name).write_bytes(await f.read())
        rel = f"{s}/{name}"
        if kind == "drama":
            raw.setdefault("drama", []).append({"clip": rel, "subtitle": ""})
        else:
            raw.setdefault(kind, []).append(rel)
    pfile(s).write_text(json.dumps(raw, ensure_ascii=False, indent=2), encoding="utf-8")
    return product(s)


class Fetch(BaseModel):
    url: str


@app.post("/api/fetch")
def fetch(f: Fetch):
    try:
        p = from_url(f.url)
    except Exception as e:
        raise HTTPException(400, f"상품 페이지를 읽지 못했어요 ({type(e).__name__}). 쿠팡은 자동 접속을 막는 경우가 많아요. 직접 입력해 주세요.")
    return {"name": p.name, "price": p.price, "images": p.images[:6], "description": p.description}


# ------------------------------------------------------------------ 대본
class ScriptReq(BaseModel):
    form: str = "essential"
    ai: bool = False


@app.post("/api/products/{s}/script")
def new_script(s: str, r: ScriptReq):
    p = from_dict(load_raw(s), MY)
    sc, src = make_script(p, "on" if r.ai else "off", form=r.form)
    od = OUT / s
    od.mkdir(parents=True, exist_ok=True)
    (od / "script.json").write_text(json.dumps(sc.to_dict(), ensure_ascii=False, indent=2), encoding="utf-8")
    return {**sc.to_dict(), "source": src}


@app.get("/api/products/{s}/script")
def get_script(s: str):
    f = OUT / s / "script.json"
    if not f.exists():
        return None
    return json.loads(f.read_text(encoding="utf-8"))


@app.put("/api/products/{s}/script")
def put_script(s: str, body: dict):
    sc = polish(Script.from_dict(body))
    od = OUT / s
    od.mkdir(parents=True, exist_ok=True)
    (od / "script.json").write_text(json.dumps(sc.to_dict(), ensure_ascii=False, indent=2), encoding="utf-8")
    return sc.to_dict()


# ------------------------------------------------------------------ 영상 만들기
class RenderReq(BaseModel):
    voice: str = "host2"
    clip_volume: float = 0.0


@app.post("/api/products/{s}/render")
def render(s: str, r: RenderReq):
    p = from_dict(load_raw(s), MY)
    sfile = OUT / s / "script.json"

    def run():
        v = make_short(p, OUT, font(), ai="off", voice=r.voice, clip_volume=r.clip_volume,
                       script_file=sfile if sfile.exists() else None)
        return {"video": f"/media/out/{s}/{v.name}?t={int(time.time())}"}

    return submit("render", p.name, run)


@app.get("/api/jobs/{jid}")
def job(jid: str):
    if jid not in JOBS:
        raise HTTPException(404, "작업이 없어요")
    j = dict(JOBS[jid])
    j["log"] = j["log"][-40:]
    return j


@app.get("/api/jobs")
def jobs():
    return sorted(({k: v for k, v in j.items() if k != "log"} for j in JOBS.values()), key=lambda j: -j["created"])[:20]


# ------------------------------------------------------------------ 결과 · 업로드
@app.get("/api/videos")
def videos():
    out = []
    for d in OUT.glob("*"):
        meta_f = d / "upload.json"
        if not meta_f.exists():
            continue
        meta = json.loads(meta_f.read_text(encoding="utf-8"))
        res = json.loads((d / "upload_result.json").read_text(encoding="utf-8")) if (d / "upload_result.json").exists() else None
        th = json.loads((d / "threads_result.json").read_text(encoding="utf-8")) if (d / "threads_result.json").exists() else None
        vt = int((d / meta["video"]).stat().st_mtime) if (d / meta["video"]).exists() else 0
        out.append({"slug": d.name, "title": meta["title"], "description": meta["description"],
                    "tags": meta.get("tags", []), "pinned_comment": meta.get("pinned_comment", ""),
                    "threads_post": meta.get("threads_post", ""), "threads_reply": meta.get("threads_reply", ""),
                    "synthetic": meta.get("synthetic", False), "affiliate": meta.get("affiliate", False),
                    "video": f"/media/out/{d.name}/{meta['video']}?t={vt}",
                    "thumb": f"/media/out/{d.name}/thumbnail.jpg?t={vt}",
                    "upload_txt": (d / "upload.txt").read_text(encoding="utf-8") if (d / "upload.txt").exists() else "",
                    "result": res, "threads": th, "made": vt})
    return sorted(out, key=lambda v: -v["made"])


class UploadReq(BaseModel):
    slugs: list[str]
    privacy: str = "private"
    publish_at: str | None = None
    interval: str = "24h"


@app.post("/api/upload")
def upload(r: UploadReq):
    if not (ROOT / "client_secret.json").exists():
        raise HTTPException(400, "client_secret.json이 없어요. 설정 화면의 '유튜브 연결 방법'을 먼저 해 주세요.")
    a = types.SimpleNamespace(
        privacy=r.privacy, publish_at=r.publish_at, interval=r.interval, category="people", synthetic=False,
        no_paid_promo=False, thumbnail=False, comment=False, force=False, expect_channel=None,
        client_secret=ROOT / "client_secret.json", token=ROOT / "token.json")
    folders = [OUT / s for s in r.slugs]

    def run():
        ok, fail = youtube.upload_many(folders, a)
        return {"ok": ok, "fail": fail}

    return submit("upload", f"{len(folders)}개 업로드", run)


# ------------------------------------------------------------------ 목소리 · 링크
class VoiceReq(BaseModel):
    voice: str
    text: str


@app.post("/api/voice-sample")
def voice_sample(r: VoiceReq):
    name = f"{r.voice}_{abs(hash(r.text)) % 10**8}.mp3"
    f = VOICE_DIR / name
    if not f.exists():
        _, _, ok = tts.synth(r.text, f, r.voice)
        if not ok:
            f.unlink(missing_ok=True)
            raise HTTPException(503, "음성을 만들지 못했어요. 인터넷 연결을 확인해 주세요.")
    return {"url": f"/media/voice/{name}"}


@app.get("/api/links")
def links():
    rows = []
    for f in product_jsons():
        r = json.loads(f.read_text(encoding="utf-8"))
        lk = r.get("link", "")
        rows.append({"no": str(r.get("link_no", "")), "name": r.get("name", ""), "link": lk, "slug": f.stem,
                     "label": "토스쇼핑 쉐어링크" if "toss.im" in lk else "쿠팡 파트너스"})
    nums = [int(x["no"]) for x in rows if x["no"].isdigit()]
    dups = sorted({x["no"] for x in rows if x["no"] and [y["no"] for y in rows].count(x["no"]) > 1})
    return {"rows": sorted(rows, key=lambda x: (not x["no"].isdigit(), int(x["no"]) if x["no"].isdigit() else 0)),
            "next": (max(nums) + 1) if nums else 1, "duplicates": dups}


# ------------------------------------------------------------------ 쓰레드 자동 게시
QUEUE_FILE = ROOT / "threads_queue.json"
_qlock = threading.Lock()


def _load_queue() -> list[dict]:
    return json.loads(QUEUE_FILE.read_text(encoding="utf-8")) if QUEUE_FILE.exists() else []


def _save_queue(q: list[dict]):
    QUEUE_FILE.write_text(json.dumps(q, ensure_ascii=False, indent=2), encoding="utf-8")


def _set_item(item_id: str, **kw):
    with _qlock:
        q = _load_queue()
        for it in q:
            if it["id"] == item_id:
                it.update(kw)
        _save_queue(q)


def _scheduler():
    """예약된 쓰레드 글을 때가 되면 올린다 (스튜디오가 켜져 있는 동안)."""
    while True:
        try:
            with _qlock:
                q = _load_queue()
                due = [it for it in q if it["status"] == "waiting" and it["due"] <= time.time()]
                for it in due:
                    it["status"] = "running"
                if due:
                    _save_queue(q)
            for it in due:
                def run(it=it):
                    try:
                        r = threads.post_folder(OUT / it["slug"])
                        _set_item(it["id"], status="done", result=r)
                        return r
                    except Exception as e:
                        _set_item(it["id"], status="error", error=str(e))
                        raise
                submit("threads", f"쓰레드 · {it['title'][:20]}", run)
        except Exception:
            traceback.print_exc()
        time.sleep(20)


threading.Thread(target=_scheduler, daemon=True).start()


@app.get("/api/threads")
def threads_status():
    q = sorted(_load_queue(), key=lambda it: it["due"])
    return {**threads.status(), "queue": q[-50:]}


class TokenIn(BaseModel):
    token: str


@app.post("/api/threads/token")
def threads_token(t: TokenIn):
    if len(t.token.strip()) < 20:
        raise HTTPException(400, "토큰이 너무 짧아요. 복사한 값을 그대로 붙여넣어 주세요.")
    threads.save_token(t.token)
    st = threads.status()
    if not st.get("connected"):
        raise HTTPException(400, f"토큰은 저장했지만 계정 확인에 실패했어요: {st.get('error', '')}")
    return st


class ThreadsReq(BaseModel):
    slugs: list[str]
    at: str | None = None          # "2026-12-24 19:00" (한국시간). 비우면 지금
    interval_hours: float = 3      # 여러 개면 간격 (링크 글을 몰아서 올리면 스팸으로 걸러지기 쉬움)


@app.post("/api/threads/post")
def threads_post(r: ThreadsReq):
    if not threads.load_token():
        raise HTTPException(400, "쓰레드가 연결되지 않았어요. 설정에서 먼저 연결해 주세요.")
    start = youtube.parse_time(r.at).timestamp() if r.at else time.time()
    added = []
    with _qlock:
        q = _load_queue()
        for i, s in enumerate(r.slugs):
            meta = json.loads((OUT / s / "upload.json").read_text(encoding="utf-8"))
            if not meta.get("threads_post"):
                raise HTTPException(400, f"{s}: 쓰레드 본문이 없어요. 영상을 다시 만들어 주세요.")
            it = {"id": uuid.uuid4().hex[:8], "slug": s, "title": meta["title"], "status": "waiting",
                  "due": start + i * max(r.interval_hours, 0.5) * 3600}
            q.append(it)
            added.append(it)
        _save_queue(q)
    return {"added": added}


@app.delete("/api/threads/queue/{item_id}")
def threads_cancel(item_id: str):
    with _qlock:
        q = _load_queue()
        q = [it for it in q if not (it["id"] == item_id and it["status"] == "waiting")]
        _save_queue(q)
    return {"ok": True}


# ------------------------------------------------------------------ 상품 리서치
@app.get("/api/research/meta")
def research_meta():
    return {"has_key": bool(research.load_key()), "quick": research.QUICK, "saved": len(research.saved())}


class KeyIn(BaseModel):
    key: str


@app.post("/api/research/key")
def research_key(k: KeyIn):
    if len(k.key.strip()) < 20:
        raise HTTPException(400, "API 키가 너무 짧아요. Google Cloud 콘솔에서 복사한 값을 그대로 붙여넣어 주세요.")
    research.save_key(k.key)
    return {"has_key": True}


@app.get("/api/research")
def research_search(q: str, days: int = 30, shorts: bool = True, fresh: bool = False):
    try:
        return research.search(q, days=days, shorts_only=shorts, use_cache=not fresh)
    except research.ResearchError as e:
        raise HTTPException(400, str(e))


@app.get("/api/research/saved")
def research_saved():
    return research.saved()


class SaveIn(BaseModel):
    video: dict
    product: str = ""
    note: str = ""


@app.post("/api/research/saved")
def research_save(r: SaveIn):
    return research.save_candidate(r.video, r.product, r.note)


@app.delete("/api/research/saved/{vid}")
def research_unsave(vid: str):
    return research.remove_candidate(vid)


@app.get("/api/research/export")
def research_export():
    return Response(research.export_csv(), media_type="text/csv; charset=utf-8",
                    headers={"Content-Disposition": "attachment; filename=research_candidates.csv"})


# ------------------------------------------------------------------ 직접 녹음한 목소리 (브루 등)
def _voice_dir(s: str) -> Path:
    return OUT / s / OWN_VOICE_DIR


def _voice_list(s: str) -> list[dict]:
    d = _voice_dir(s)
    out = []
    for f in sorted(d.glob("*")) if d.exists() else []:
        if f.suffix.lower() in OWN_VOICE_EXT and f.stem.isdigit():
            out.append({"n": int(f.stem), "name": f.name, "dur": round(tts.probe_duration(f), 1),
                        "url": f"/media/out/{quote(s)}/{quote(OWN_VOICE_DIR)}/{quote(f.name)}?t={int(f.stat().st_mtime)}"})
    return out


@app.get("/api/products/{s}/voices")
def voices_list(s: str):
    return _voice_list(s)


@app.post("/api/products/{s}/voices")
async def voices_add(s: str, files: list[UploadFile] = File(...), scene: int = Form(0)):
    """scene=N이면 그 장면에 한 개, 0이면 파일 이름 순서대로 01, 02…에 넣는다."""
    d = _voice_dir(s)
    d.mkdir(parents=True, exist_ok=True)
    files = sorted(files, key=lambda f: f.filename or "")
    start = scene if scene > 0 else 1
    for k, f in enumerate(files[:1] if scene > 0 else files):
        ext = Path(f.filename or "").suffix.lower()
        if ext not in OWN_VOICE_EXT:
            raise HTTPException(400, f"{f.filename}: wav, mp3, m4a 파일만 올릴 수 있어요")
        n = start + k
        for old in d.glob(f"{n:02d}.*"):
            old.unlink()
        (d / f"{n:02d}{ext}").write_bytes(await f.read())
    return _voice_list(s)


@app.delete("/api/products/{s}/voices")
def voices_clear(s: str, n: int = 0):
    d = _voice_dir(s)
    for f in (d.glob(f"{n:02d}.*") if n else d.glob("*")) if d.exists() else []:
        if f.suffix.lower() in OWN_VOICE_EXT:
            f.unlink()
    return _voice_list(s)
