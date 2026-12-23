"""상품 리서치 — 유튜브에서 '구독자 수보다 많이 본' 쇼츠를 찾는다 (YouTube Data API v3).

필요한 것: Google Cloud 콘솔의 'API 키' (youtube_api_key.txt, git에 올리지 않음).
검색 1번 = search.list(약 100유닛) + videos.list + channels.list(각 1유닛 안팎). 같은 검색은 6시간 동안 저장해 다시 쓴다.
"""
from __future__ import annotations

import hashlib
import json
import re
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

API = "https://www.googleapis.com/youtube/v3"
ROOT = Path(__file__).resolve().parent.parent
KEY_FILE = ROOT / "youtube_api_key.txt"
CACHE_DIR = ROOT / "output" / "_research_cache"
SAVED_FILE = ROOT / "research_saved.json"   # 상품 목록(my/*.json)과 섞이지 않게 따로
CACHE_HOURS = 6

QUICK = ["쿠팡 추천템", "다이소 꿀템", "살림템 추천", "주방템 추천", "자취템 추천", "신박한 물건", "겨울 꿀템", "생활용품 추천"]


class ResearchError(Exception):
    pass


def load_key() -> str | None:
    if KEY_FILE.exists():
        k = KEY_FILE.read_text(encoding="utf-8").strip()
        return k or None
    return None


def save_key(key: str):
    KEY_FILE.write_text(key.strip() + "\n", encoding="utf-8")


def _get(path: str, **params) -> dict:
    key = load_key()
    if not key:
        raise ResearchError("유튜브 API 키가 없어요. 설정에서 API 키를 넣어 주세요.")
    params["key"] = key
    r = requests.get(f"{API}/{path}", params=params, timeout=30)
    data = r.json() if r.headers.get("content-type", "").startswith("application/json") else {}
    if r.status_code >= 400:
        err = (data.get("error") or {})
        reason = ((err.get("errors") or [{}])[0]).get("reason", "")
        if reason in ("quotaExceeded", "dailyLimitExceeded"):
            raise ResearchError("오늘 유튜브 API 사용량을 다 썼어요. 내일 다시 해 주세요 (한국시간 오후 4~5시쯤 초기화).")
        raise ResearchError(f"유튜브 API 오류({r.status_code}): {err.get('message', r.text[:150])}")
    return data


def _iso_seconds(d: str) -> int:
    m = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d or "")
    if not m:
        return 0
    dd, hh, mm, ss = (int(x or 0) for x in m.groups())
    return ((dd * 24 + hh) * 60 + mm) * 60 + ss


def grade(ratio: float | None) -> str:
    if ratio is None:
        return "-"
    return "Great" if ratio >= 10 else "Good" if ratio >= 3 else "Normal" if ratio >= 1 else "Bad" if ratio >= 0.3 else "Worst"


def search(q: str, days: int = 30, shorts_only: bool = True, max_results: int = 50, use_cache: bool = True) -> dict:
    """키워드 검색 → 영상별 조회수·구독자·배수(조회수 ÷ 구독자)."""
    q = q.strip()
    if not q:
        raise ResearchError("검색어를 넣어 주세요.")
    ck = hashlib.md5(f"{q}|{days}|{shorts_only}|{max_results}".encode()).hexdigest()[:12]
    cf = CACHE_DIR / f"{ck}.json"
    if use_cache and cf.exists() and time.time() - cf.stat().st_mtime < CACHE_HOURS * 3600:
        data = json.loads(cf.read_text(encoding="utf-8"))
        data["cached"] = True
        return data

    after = (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%SZ")
    params = dict(part="id", q=q, type="video", order="viewCount", maxResults=min(max_results, 50),
                  publishedAfter=after, regionCode="KR", relevanceLanguage="ko")
    if shorts_only:
        params["videoDuration"] = "short"   # 4분 미만 → 아래에서 3분 이하만 남김
    ids = [it["id"]["videoId"] for it in _get("search", **params).get("items", []) if it.get("id", {}).get("videoId")]
    videos = []
    if ids:
        vs = _get("videos", part="snippet,statistics,contentDetails", id=",".join(ids)).get("items", [])
        ch_ids = sorted({v["snippet"]["channelId"] for v in vs})
        subs = {}
        for i in range(0, len(ch_ids), 50):
            for c in _get("channels", part="statistics", id=",".join(ch_ids[i:i + 50])).get("items", []):
                st = c.get("statistics", {})
                subs[c["id"]] = None if st.get("hiddenSubscriberCount") else int(st.get("subscriberCount", 0))
        for v in vs:
            sn, st = v["snippet"], v.get("statistics", {})
            sec = _iso_seconds(v.get("contentDetails", {}).get("duration", ""))
            if shorts_only and sec > 180:
                continue
            views = int(st.get("viewCount", 0))
            s = subs.get(sn["channelId"])
            ratio = round(views / s, 2) if s else None
            th = sn.get("thumbnails", {})
            videos.append({
                "id": v["id"], "url": f"https://www.youtube.com/shorts/{v['id']}" if sec <= 180 else f"https://youtu.be/{v['id']}",
                "title": sn.get("title", ""), "channel": sn.get("channelTitle", ""), "channel_id": sn["channelId"],
                "published": sn.get("publishedAt", ""), "views": views, "likes": int(st.get("likeCount", 0) or 0),
                "comments": int(st.get("commentCount", 0) or 0), "seconds": sec, "subs": s, "ratio": ratio,
                "grade": grade(ratio),
                "thumb": (th.get("medium") or th.get("high") or th.get("default") or {}).get("url", ""),
            })
    videos.sort(key=lambda x: -(x["ratio"] or 0))
    data = {"q": q, "days": days, "shorts_only": shorts_only, "fetched_at": int(time.time()), "videos": videos,
            "over_subs": sum(1 for x in videos if (x["ratio"] or 0) >= 1), "cached": False}
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    cf.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    return data


# ------------------------------------------------------------------ 저장한 상품 후보
def saved() -> list[dict]:
    return json.loads(SAVED_FILE.read_text(encoding="utf-8")) if SAVED_FILE.exists() else []


def save_candidate(video: dict, product: str = "", note: str = "") -> list[dict]:
    items = [x for x in saved() if x["id"] != video["id"]]
    items.insert(0, {**{k: video.get(k) for k in ("id", "url", "title", "channel", "views", "subs", "ratio", "grade",
                                                   "published", "thumb", "seconds")},
                     "product": product, "note": note, "saved_at": int(time.time())})
    SAVED_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
    return items


def remove_candidate(vid: str) -> list[dict]:
    items = [x for x in saved() if x["id"] != vid]
    SAVED_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
    return items


def export_csv() -> str:
    """어사이드 조사 양식(sourcing/research_template.csv)의 열에 맞춰 내보낸다."""
    import csv
    import io
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["상품키워드", "쿠팡URL", "가격", "정가(할인전)", "리뷰수", "평점", "로켓배송(Y/N)", "카테고리",
                "판매페이지_장점(원문 그대로, |로 구분)", "불편(pain)", "타깃",
                "참고쇼츠_URL(|구분)", "참고쇼츠_최고조회수", "참고쇼츠_10만이상_개수(최근3개월)",
                "이미지(파일명 또는 URL, |구분)", "KC인증(해당시 번호)", "비고"])
    for x in saved():
        w.writerow([x.get("product", ""), "", "", "", "", "", "", "", "", "", "", x["url"], x["views"],
                    1 if x["views"] >= 100_000 else 0, "", "",
                    f"{x['title']} / 구독자 대비 x{x['ratio']} / {x.get('note', '')}"])
    return "\ufeff" + buf.getvalue()
