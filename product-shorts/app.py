"""살림픽 상품 쇼츠 자동화 - 화면(툴) 버전

실행: py -m streamlit run app.py   (또는 '살림픽_툴_실행.bat' 더블클릭)
"""
from __future__ import annotations

import contextlib
import json
import shutil
import types
from datetime import datetime, timedelta
from pathlib import Path

import pandas as pd
import streamlit as st

from shortsmaker import fonts, tts, youtube
from shortsmaker.pipeline import make_short, slug
from shortsmaker.product import from_dict
from shortsmaker.script import Script, make_script, polish

ROOT = Path(__file__).resolve().parent
MY, OUT, SOURCING = ROOT / "my", ROOT / "output", ROOT / "sourcing"
MY.mkdir(exist_ok=True)
OUT.mkdir(exist_ok=True)

st.set_page_config(page_title="살림픽 쇼츠 자동화", page_icon="🛒", layout="wide")
st.markdown("""
<style>
.block-container {padding-top: 1.6rem;}
h1, h2, h3 {letter-spacing: -0.02em;}
.pill {display:inline-block; padding:2px 10px; border-radius:999px; font-size:0.85rem; margin-right:4px;}
.ok {background:#e7f6ec; color:#16733a;} .no {background:#fdecec; color:#b42318;} .mid {background:#fff4d6; color:#8a5a00;}
.card {border:1px solid rgba(128,128,128,.25); border-radius:14px; padding:14px 16px; margin-bottom:10px;}
</style>
""", unsafe_allow_html=True)


# ------------------------------------------------------------------ 공용
@st.cache_resource
def get_font():
    return fonts.find_font()


def product_files() -> list[Path]:
    return sorted(f for f in MY.glob("*.json") if not f.name.startswith("_"))


def load_raw(p: Path) -> dict:
    return json.loads(p.read_text(encoding="utf-8"))


def save_raw(raw: dict) -> Path:
    path = MY / f"{slug(raw['name'])}.json"
    path.write_text(json.dumps(raw, ensure_ascii=False, indent=2), encoding="utf-8")
    return path


def to_product(path: Path):
    return from_dict(load_raw(path), path.parent)


def out_dir(name: str) -> Path:
    return OUT / slug(name)


def pill(ok, yes, no, mid=None):
    cls = "ok" if ok is True else ("mid" if ok is None else "no")
    return f'<span class="pill {cls}">{yes if ok is True else (mid if ok is None else no)}</span>'


class LiveLog:
    """print() 출력을 화면에 실시간으로 보여 준다."""
    def __init__(self, box):
        self.box, self.lines = box, []

    def write(self, s):
        if s.strip():
            self.lines += [x for x in s.splitlines() if x.strip()]
            self.box.code("\n".join(self.lines[-30:]), language=None)

    def flush(self):
        pass


def save_upload(files, folder: Path) -> list[str]:
    folder.mkdir(parents=True, exist_ok=True)
    names = []
    for f in files or []:
        (folder / f.name).write_bytes(f.getbuffer())
        names.append(f"{folder.name}/{f.name}")
    return names


# ------------------------------------------------------------------ 사이드바
st.sidebar.title("🛒 살림픽")
st.sidebar.caption("상품 쇼츠 자동화")
page = st.sidebar.radio("메뉴", ["🏠 홈", "🛍️ 상품", "🎬 만들기", "📺 결과·업로드", "🎤 목소리", "🔢 링크 번호"],
                        label_visibility="collapsed")
st.sidebar.divider()
st.sidebar.caption(f"작업 폴더\n\n`{ROOT}`")


# ------------------------------------------------------------------ 홈
if page == "🏠 홈":
    st.title("오늘 할 일")
    prods = product_files()
    made = [d for d in OUT.glob("*") if (d / "upload.json").exists()]
    up = [d for d in made if (d / "upload_result.json").exists()]
    c1, c2, c3 = st.columns(3)
    c1.metric("등록한 상품", len(prods))
    c2.metric("만든 영상", len(made))
    c3.metric("업로드한 영상", len(up))

    st.subheader("준비 상태")
    ff = shutil.which("ffmpeg") is not None
    try:
        get_font()
        font_ok = True
    except Exception:
        font_ok = False
    cs = (ROOT / "client_secret.json").exists()
    tk = (ROOT / "token.json").exists()
    cid = youtube.expected_channel(types.SimpleNamespace(expect_channel=None))
    st.markdown(
        pill(ff, "ffmpeg 설치됨", "ffmpeg 없음 → install_windows.ps1 실행") +
        pill(font_ok, "자막 폰트 준비됨", "폰트 없음 (인터넷 연결 확인)") +
        pill(True if cs else None, "유튜브 연결 파일 있음", "", "client_secret.json 없음 (업로드할 때만 필요)") +
        pill(tk if cs else None, "유튜브 로그인됨", "로그인 전", "로그인 전") +
        pill(bool(cid), f"업로드 채널 고정: {cid}", "채널 고정 안 됨"),
        unsafe_allow_html=True)

    st.subheader("순서")
    st.markdown("""
1. **🛍️ 상품**: 상품 정보, 사진, 영상 클립(또는 Flow 드라마 클립)을 등록해요.
2. **🎬 만들기**: 대본을 만들어 고치고, 영상을 만들어요.
3. **📺 결과·업로드**: 영상을 확인하고 유튜브에 올려요. 그다음 프로필 링크에 번호대로 링크를 추가해요.
""")
    if not prods:
        st.info("아직 등록한 상품이 없어요. 왼쪽 **🛍️ 상품**에서 시작하세요.")


# ------------------------------------------------------------------ 상품
elif page == "🛍️ 상품":
    st.title("상품 등록·수정")
    files = product_files()
    labels = ["➕ 새 상품"] + [load_raw(f).get("name", f.stem) for f in files]
    choice = st.selectbox("상품 선택", range(len(labels)), format_func=lambda i: labels[i])
    raw = {} if choice == 0 else load_raw(files[choice - 1])

    with st.form("product"):
        c1, c2 = st.columns(2)
        name = c1.text_input("상품명 *", raw.get("name", ""))
        link_no = c2.text_input("프로필 링크 번호 * (예: 1)", str(raw.get("link_no", "")))
        c3, c4 = st.columns(2)
        price = c3.text_input("판매가 (예: 12,900)", str(raw.get("price", "")))
        orig = c4.text_input("할인 전 가격 (있으면)", str(raw.get("original_price", "")))
        feats = st.text_area("장점 (판매 페이지 문구, 한 줄에 하나) *", "\n".join(raw.get("features", [])), height=110)
        c5, c6 = st.columns(2)
        pain = c5.text_input("고객이 겪는 불편 (후킹 첫 문장에 써요)", raw.get("pain", ""))
        target = c6.text_input("타깃 (예: 자취생)", raw.get("target", ""))
        link = st.text_input("쿠팡 파트너스 링크", raw.get("link", ""))
        st.markdown("**사진·영상 추가** (저장하면 `my/상품명/` 폴더에 들어가요)")
        u1, u2 = st.columns(2)
        new_imgs = u1.file_uploader("상품 사진", type=["jpg", "jpeg", "png", "webp"], accept_multiple_files=True)
        new_clips = u2.file_uploader("직접 찍은 영상 클립", type=["mp4", "mov", "m4v"], accept_multiple_files=True)
        new_drama = st.file_uploader("Flow·Veo 드라마 클립 (순서대로, 원래 대사 소리를 써요)", type=["mp4", "mov"],
                                     accept_multiple_files=True)
        submitted = st.form_submit_button("💾 저장", type="primary", use_container_width=True)

    if submitted:
        if not name.strip() or not feats.strip():
            st.error("상품명과 장점은 꼭 넣어 주세요.")
        else:
            folder = MY / slug(name)
            raw.update({
                "name": name.strip(), "link_no": link_no.strip(), "price": price.strip(),
                "original_price": orig.strip(), "pain": pain.strip(), "target": target.strip(),
                "link": link.strip(), "features": [x.strip() for x in feats.splitlines() if x.strip()],
            })
            raw["images"] = raw.get("images", []) + save_upload(new_imgs, folder)
            raw["clips"] = raw.get("clips", []) + save_upload(new_clips, folder)
            raw["drama"] = raw.get("drama", []) + [{"clip": c, "subtitle": ""} for c in save_upload(new_drama, folder)]
            old = files[choice - 1] if choice else None
            path = save_raw(raw)
            if old and old != path:
                old.unlink(missing_ok=True)  # 상품명을 바꿨으면 예전 파일 정리
            st.success(f"저장했어요: {path.name}")
            st.rerun()

    if raw:
        st.divider()
        st.subheader("등록된 사진·영상")
        imgs = raw.get("images", [])
        if imgs:
            cols = st.columns(min(len(imgs), 5))
            for i, im in enumerate(imgs):
                p = MY / im
                with cols[i % len(cols)]:
                    if p.exists():
                        st.image(str(p), caption=Path(im).name, use_container_width=True)
                    else:
                        st.caption(f"⚠️ 없음: {im}")
        for c in raw.get("clips", []):
            st.caption(f"🎞️ 클립: {c}")
        if raw.get("drama"):
            st.markdown("**드라마 클립 자막·자르기** (자막은 화면에 띄울 대사, 자르기는 몇 초에서 끝낼지)")
            ddf = pd.DataFrame([{"클립": d["clip"], "자막": d.get("subtitle", ""), "자르기(초)": d.get("end")}
                                for d in raw["drama"]])
            edited = st.data_editor(ddf, disabled=["클립"], use_container_width=True, num_rows="dynamic", key="dr")
            if st.button("드라마 설정 저장"):
                raw["drama"] = [{"clip": r["클립"], "subtitle": r["자막"] or "",
                                 **({"end": float(r["자르기(초)"])} if pd.notna(r["자르기(초)"]) and r["자르기(초)"] else {})}
                                for _, r in edited.iterrows() if r["클립"]]
                save_raw(raw)
                st.success("저장했어요")
        keep = st.multiselect("빼고 싶은 사진·클립 고르기", imgs + raw.get("clips", []))
        if keep and st.button("선택한 것 빼기"):
            raw["images"] = [x for x in imgs if x not in keep]
            raw["clips"] = [x for x in raw.get("clips", []) if x not in keep]
            save_raw(raw)
            st.rerun()


# ------------------------------------------------------------------ 만들기
elif page == "🎬 만들기":
    st.title("대본 고치고 영상 만들기")
    files = product_files()
    if not files:
        st.info("먼저 🛍️ 상품에서 상품을 등록하세요.")
        st.stop()
    names = [load_raw(f)["name"] for f in files]
    idx = st.selectbox("상품", range(len(files)), format_func=lambda i: names[i])
    pfile = files[idx]
    prod = to_product(pfile)
    od = out_dir(prod.name)
    sfile = od / "script.json"

    left, right = st.columns([3, 2])
    with left:
        st.subheader("① 대본")
        c1, c2 = st.columns(2)
        use_ai = c1.toggle("Claude로 대본 쓰기", value=False, help="ANTHROPIC_API_KEY가 있어야 해요 (유료)")
        if c2.button("대본 새로 만들기", use_container_width=True):
            s, src = make_script(prod, "on" if use_ai else "off")
            od.mkdir(parents=True, exist_ok=True)
            sfile.write_text(json.dumps(s.to_dict(), ensure_ascii=False, indent=2), encoding="utf-8")
            st.toast(f"대본을 만들었어요 ({src})")
        if sfile.exists():
            sd = json.loads(sfile.read_text(encoding="utf-8"))
            sd["title"] = st.text_input("영상 제목", sd.get("title", ""))
            st.caption("나레이션 = 읽어 줄 말 · 화면 자막 = 화면에 뜨는 글 (**강조**는 빨강, ~~취소선~~, 줄바꿈 가능)")
            KIND = {"hook": "🎣 후킹", "drama": "🎭 드라마", "feature": "✨ 장점", "price": "💰 가격·링크", "cta": "👉 안내"}
            new_scenes = []
            for k, sc in enumerate(sd["scenes"]):
                with st.container(border=True):
                    h1, h2 = st.columns([4, 1])
                    h1.markdown(f"**{k + 1}. {KIND.get(sc['kind'], sc['kind'])}**")
                    drop = h2.checkbox("빼기", key=f"drop_{k}")
                    is_drama = sc.get("drama", -1) >= 0
                    if is_drama:
                        st.caption(f"드라마 클립 {sc['drama'] + 1}번의 원래 대사 소리를 써요")
                        nar = ""
                    else:
                        nar = st.text_area("나레이션", sc["narration"], key=f"nar_{k}", height=80)
                    cap = st.text_area("화면 자막", sc["caption"], key=f"cap_{k}", height=115)
                    if not drop:
                        new_scenes.append({**sc, "narration": nar, "caption": cap})
            if st.button("💾 대본 저장", use_container_width=True, type="primary"):
                sd["scenes"] = new_scenes
                s = polish(Script.from_dict(sd))
                sfile.write_text(json.dumps(s.to_dict(), ensure_ascii=False, indent=2), encoding="utf-8")
                st.toast("대본을 저장했어요")
                st.rerun()
        else:
            st.info("**대본 새로 만들기**를 누르세요.")

    with right:
        st.subheader("② 영상")
        voice = st.selectbox("목소리", list(tts.PRESETS), index=list(tts.PRESETS).index("host2"))
        bgm = st.file_uploader("배경음악 (선택)", type=["mp3", "wav", "m4a"])
        clip_vol = st.slider("직접 찍은 클립의 원래 소리", 0.0, 1.0, 0.0, 0.1)
        if st.button("🎬 영상 만들기", type="primary", use_container_width=True):
            bgm_path = None
            if bgm:
                bgm_path = ROOT / "my" / f"_bgm_{bgm.name}"
                bgm_path.write_bytes(bgm.getbuffer())
            with st.status("영상 만드는 중… (1~2분)", expanded=True) as status:
                log = LiveLog(st.empty())
                try:
                    with contextlib.redirect_stdout(log):
                        make_short(prod, OUT, get_font(), ai="off", voice=voice, bgm=bgm_path,
                                   script_file=sfile if sfile.exists() else None, clip_volume=clip_vol)
                    status.update(label="완성!", state="complete")
                except Exception as e:
                    status.update(label="실패", state="error")
                    st.error(str(e))
        vids = list(od.glob("*.mp4")) if od.exists() else []
        vids = [v for v in vids if not v.name.endswith("_nobgm.mp4")]
        if vids:
            vc, _ = st.columns([3, 1])  # 휴대폰 화면 크기 정도로
            vc.video(str(vids[0]))
            st.caption(f"`{vids[0]}`")


# ------------------------------------------------------------------ 결과·업로드
elif page == "📺 결과·업로드":
    st.title("만든 영상 · 유튜브 업로드")
    folders = sorted([d for d in OUT.glob("*") if (d / "upload.json").exists()],
                     key=lambda d: d.stat().st_mtime, reverse=True)
    if not folders:
        st.info("아직 만든 영상이 없어요.")
        st.stop()
    chosen = []
    for d in folders:
        meta = json.loads((d / "upload.json").read_text(encoding="utf-8"))
        res = (json.loads((d / "upload_result.json").read_text(encoding="utf-8"))
               if (d / "upload_result.json").exists() else None)
        with st.container(border=True):
            c1, c2, c3 = st.columns([1, 2, 1])
            if (d / "thumbnail.jpg").exists():
                c1.image(str(d / "thumbnail.jpg"), use_container_width=True)
            with c2:
                st.markdown(f"**{meta['title']}**")
                if res:
                    st.markdown(pill(True, f"업로드됨 · {res['privacy']}", "") + f" [{res['url']}]({res['url']})",
                                unsafe_allow_html=True)
                else:
                    st.markdown(pill(False, "", "아직 안 올림"), unsafe_allow_html=True)
                if meta.get("synthetic"):
                    st.caption("AI 드라마 장면 포함 → 합성 콘텐츠로 표시돼요")
                with st.expander("설명란·프로필 링크 문구 보기"):
                    st.code((d / "upload.txt").read_text(encoding="utf-8") if (d / "upload.txt").exists() else "",
                            language=None)
                v = d / meta["video"]
                if v.exists():
                    with st.expander("영상 보기"):
                        vc, _ = st.columns([1, 1])
                        vc.video(str(v))
            with c3:
                if not res and st.checkbox("업로드할래요", key=f"sel_{d.name}"):
                    chosen.append(d)

    st.divider()
    st.subheader("유튜브 업로드")
    if not (ROOT / "client_secret.json").exists():
        st.warning("`client_secret.json`이 없어요. PC_실행가이드.md 4단계를 먼저 해 주세요.")
    c1, c2, c3 = st.columns(3)
    privacy = c1.selectbox("공개 범위", ["private", "unlisted", "public"],
                           format_func={"private": "비공개", "unlisted": "일부 공개", "public": "공개"}.get)
    sched = c2.toggle("예약 공개")
    publish_at = None
    if sched:
        dflt = datetime.now() + timedelta(days=1)
        dd = c2.date_input("날짜", dflt.date())
        tt = c2.time_input("시간", dflt.replace(hour=19, minute=0).time())
        publish_at = f"{dd} {tt.strftime('%H:%M')}"
    interval = c3.selectbox("여러 개면 간격", ["3h", "6h", "12h", "24h"], index=3)
    st.caption(f"선택한 영상: {len(chosen)}개 · 업로드 전에 채널이 살림픽인지 확인하고, 아니면 멈춰요.")
    if st.button("⬆️ 업로드", type="primary", disabled=not chosen):
        a = types.SimpleNamespace(
            privacy=privacy, publish_at=publish_at, interval=interval, category="people", synthetic=False,
            no_paid_promo=False, thumbnail=False, comment=False, force=False, expect_channel=None,
            client_secret=ROOT / "client_secret.json", token=ROOT / "token.json")
        with st.status("업로드 중… 처음이면 브라우저에서 구글 로그인을 해 주세요", expanded=True) as status:
            log = LiveLog(st.empty())
            try:
                with contextlib.redirect_stdout(log):
                    ok, fail = youtube.upload_many(chosen, a)
                status.update(label=f"업로드 {ok}개, 실패 {fail}개", state="complete" if not fail else "error")
                st.info("올린 뒤에는 각 영상의 '프로필 링크 문구'를 채널 프로필 링크에 추가하세요.")
            except Exception as e:
                status.update(label="업로드 실패", state="error")
                st.error(str(e))


# ------------------------------------------------------------------ 목소리
elif page == "🎤 목소리":
    st.title("목소리 고르기")
    text = st.text_area("읽어 볼 문장", "창문 틈으로 찬바람 들어오는 집이라면, 주목해 주세요! "
                        "지퍼형 방풍비닐은요, 지퍼로 열고 닫아서 환기도 편해요! "
                        "가격은 12,900원이에요! 제품 정보는 프로필 링크 1번에서 확인해 보세요!")
    picks = st.multiselect("들어 볼 목소리", list(tts.PRESETS), default=["host2", "host", "host_m"])
    if st.button("▶️ 샘플 만들기", type="primary"):
        vdir = ROOT / "output_voice_test"
        vdir.mkdir(exist_ok=True)
        for name in picks:
            v, r, p = tts.resolve(name)
            f = vdir / f"{name}.mp3"
            _, dur, ok = tts.synth(text, f, name)
            st.markdown(f"**{name}** · {v} · 속도 {r} · 톤 {p}")
            if ok:
                st.audio(str(f))
            else:
                st.error("음성을 만들지 못했어요 (인터넷 연결 확인)")
                break
    st.caption("기본 목소리는 host2예요. 🎬 만들기에서 영상마다 바꿀 수 있어요.")


# ------------------------------------------------------------------ 링크 번호
elif page == "🔢 링크 번호":
    st.title("프로필 링크 번호 장부")
    st.caption("영상은 '프로필 링크 N번'으로 안내해요. 번호는 상품마다 고정하고, 한 번 쓴 번호는 다시 쓰지 마세요.")
    rows = []
    for f in product_files():
        r = load_raw(f)
        rows.append({"번호": str(r.get("link_no", "")), "상품명": r.get("name", ""), "파트너스 링크": r.get("link", "")})
    df = pd.DataFrame(rows or [{"번호": "", "상품명": "", "파트너스 링크": ""}])
    dup = df[df["번호"].ne("") & df["번호"].duplicated(keep=False)]
    if not dup.empty:
        st.error(f"같은 번호를 쓰는 상품이 있어요: {', '.join(dup['상품명'])}")
    empty = df[df["번호"].eq("") & df["상품명"].ne("")]
    if not empty.empty:
        st.warning(f"번호가 없는 상품: {', '.join(empty['상품명'])}")
    st.dataframe(df.sort_values("번호"), use_container_width=True, hide_index=True)
    used = sorted(int(x) for x in df["번호"] if str(x).isdigit())
    st.markdown(f"다음에 쓸 번호: **{(used[-1] + 1) if used else 1}번**")
    st.markdown("**유튜브 스튜디오 → 맞춤설정 → 기본 정보 → 링크**에 아래처럼 넣으세요.")
    st.code("\n".join(f"{r['번호']}번 {r['상품명']} (쿠팡 파트너스)\t{r['파트너스 링크']}"
                      for r in rows if r["번호"]), language=None)
