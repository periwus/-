#!/usr/bin/env python3
"""만든 영상의 쓰레드 본문 + 첫 답글(링크)을 쓰레드에 올린다.

  py threads_post.py --token "장기 토큰"          # 처음 한 번 연결
  py threads_post.py output/상품폴더               # 바로 올리기
  py threads_post.py output --interval 3          # 안 올린 것 전부, 3시간 간격 (창을 켜 둬야 함)
"""
import argparse
import sys
import time
from pathlib import Path

from shortsmaker import threads, youtube


def main():
    ap = argparse.ArgumentParser(description="쓰레드 자동 게시")
    ap.add_argument("path", nargs="?", type=Path)
    ap.add_argument("--token", help="Threads 장기 액세스 토큰 저장")
    ap.add_argument("--interval", type=float, default=3, help="여러 개면 간격(시간), 기본 3")
    ap.add_argument("--force", action="store_true", help="이미 올린 것도 다시")
    a = ap.parse_args()
    if a.token:
        threads.save_token(a.token)
    st = threads.status()
    if not st.get("connected"):
        sys.exit(f"쓰레드 연결 실패: {st.get('error', '토큰이 없어요 (--token)')}")
    print(f"쓰레드 계정: @{st['username']} (토큰 {st['days_left']}일 남음)")
    if not a.path:
        return
    folders = youtube.find_folders(a.path)
    for i, f in enumerate(folders):
        try:
            r = threads.post_folder(f, force=a.force)
        except threads.ThreadsError as e:
            print(f"  ✘ {f.name}: {e}")
            continue
        if not r.get("skipped") and i < len(folders) - 1:
            print(f"  … {a.interval}시간 기다렸다가 다음 글을 올려요 (창을 닫으면 멈춰요)")
            time.sleep(a.interval * 3600)


if __name__ == "__main__":
    main()
