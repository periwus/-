"""쓰레드(Threads) 자동 게시 — Meta 공식 Threads API.

- 본문(텍스트)을 올리고, 첫 답글로 파트너스 링크 + 대가성 문구를 단다.
- 영상은 API가 '공개 인터넷 주소'만 받아서 자동으로 올릴 수 없다 (필요하면 앱에서 직접 첨부).
- 토큰은 threads_token.json (내 PC에만, git에 올리지 않음). 60일짜리 장기 토큰이며 만료 10일 전부터 자동 연장.
"""
from __future__ import annotations

import json
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

API = "https://graph.threads.net/v1.0"
ROOT = Path(__file__).resolve().parent.parent
TOKEN_FILE = ROOT / "threads_token.json"
KST = timezone(timedelta(hours=9))
MAX_LEN = 500  # 쓰레드 글자 수 제한


class ThreadsError(Exception):
    pass


# ------------------------------------------------------------------ 토큰
def load_token() -> dict | None:
    if not TOKEN_FILE.exists():
        return None
    return json.loads(TOKEN_FILE.read_text(encoding="utf-8"))


def save_token(access_token: str, expires_in: int | None = None) -> dict:
    data = {"access_token": access_token.strip(),
            "saved_at": int(time.time()),
            "expires_at": int(time.time()) + int(expires_in or 60 * 86400)}
    TOKEN_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return data


def _call(method: str, path: str, **params) -> dict:
    tok = load_token()
    if not tok:
        raise ThreadsError("쓰레드 토큰이 없어요. 설정에서 쓰레드를 연결해 주세요.")
    params["access_token"] = tok["access_token"]
    url = path if path.startswith("http") else f"{API}/{path}"
    r = requests.request(method, url, params=params, timeout=30)
    try:
        data = r.json()
    except ValueError:
        data = {}
    if r.status_code >= 400 or "error" in data:
        msg = (data.get("error") or {}).get("message") or r.text[:200]
        raise ThreadsError(f"쓰레드 API 오류({r.status_code}): {msg}")
    return data


def refresh_if_needed(days_left: int = 10) -> bool:
    """만료가 가까우면 장기 토큰을 연장한다 (발급 후 24시간이 지나야 연장 가능)."""
    tok = load_token()
    if not tok or tok["expires_at"] - time.time() > days_left * 86400:
        return False
    data = _call("GET", "https://graph.threads.net/refresh_access_token", grant_type="th_refresh_token")
    save_token(data["access_token"], data.get("expires_in"))
    return True


def me() -> dict:
    """연결된 계정 확인: {id, username}."""
    return _call("GET", "me", fields="id,username")


def status() -> dict:
    tok = load_token()
    if not tok:
        return {"connected": False}
    left = int((tok["expires_at"] - time.time()) / 86400)
    try:
        u = me()
        return {"connected": True, "username": u.get("username"), "id": u.get("id"), "days_left": left}
    except Exception as e:
        return {"connected": False, "error": str(e), "days_left": left}


# ------------------------------------------------------------------ 게시
def _wait_ready(container_id: str, timeout: int = 60):
    end = time.time() + timeout
    while time.time() < end:
        st = _call("GET", container_id, fields="status,error_message")
        if st.get("status") in ("FINISHED", None):
            return
        if st.get("status") in ("ERROR", "EXPIRED"):
            raise ThreadsError(f"게시 준비 실패: {st.get('error_message') or st.get('status')}")
        time.sleep(3)
    raise ThreadsError("게시 준비가 너무 오래 걸려요. 잠시 뒤 다시 해 주세요.")


def publish_text(text: str, reply_to: str | None = None) -> str:
    """텍스트 글(또는 답글)을 올리고 글 id를 돌려준다."""
    if len(text) > MAX_LEN:
        raise ThreadsError(f"글이 {len(text)}자예요. 쓰레드는 {MAX_LEN}자까지만 올라가요.")
    user = me()["id"]
    params = {"media_type": "TEXT", "text": text}
    if reply_to:
        params["reply_to_id"] = reply_to
    cid = _call("POST", f"{user}/threads", **params)["id"]
    _wait_ready(cid)
    return _call("POST", f"{user}/threads_publish", creation_id=cid)["id"]


def post_folder(folder: Path, force: bool = False) -> dict:
    """영상 폴더의 upload.json에 있는 쓰레드 본문과 첫 답글을 올린다. 이미 올렸으면 건너뛴다."""
    meta = json.loads((folder / "upload.json").read_text(encoding="utf-8"))
    res_file = folder / "threads_result.json"
    if res_file.exists() and not force:
        r = json.loads(res_file.read_text(encoding="utf-8"))
        print(f"  - 이미 쓰레드에 올림: {folder.name} → {r.get('permalink') or r['post_id']}")
        return {**r, "skipped": True}
    body, reply = meta.get("threads_post", ""), meta.get("threads_reply", "")
    if not body:
        raise ThreadsError("쓰레드 본문이 없어요. 영상을 다시 만들면 생겨요.")
    refresh_if_needed()
    print(f"🧵 쓰레드 게시: {body.splitlines()[0][:40]}")
    post_id = publish_text(body)
    result = {"post_id": post_id, "reply_id": None, "posted_at": datetime.now(KST).isoformat(timespec="seconds")}
    try:
        result["permalink"] = _call("GET", post_id, fields="permalink").get("permalink")
    except Exception:
        result["permalink"] = None
    res_file.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    if reply:
        time.sleep(5)  # 본문이 완전히 올라간 뒤 답글
        result["reply_id"] = publish_text(reply, reply_to=post_id)
        print("    ✔ 첫 답글(링크) 작성")
        res_file.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"    ✔ {result.get('permalink') or post_id}")
    return result
