#!/usr/bin/env python3
"""목소리 비교: 같은 문장을 프리셋별로 읽게 해서 직접 듣고 고르기

  py voice_test.py                       # 모든 프리셋 샘플
  py voice_test.py --text "읽을 문장"     # 문장 바꾸기
  py voice_test.py --voice host --rate +30% --pitch +12Hz   # 직접 조합해 보기

마음에 드는 걸 고르면 영상 만들 때  py shorts.py 상품.json --voice host2  처럼 씁니다.
"""
import argparse
import os
import sys
from pathlib import Path

from shortsmaker import tts

SAMPLE = ("창문 틈으로 찬바람 들어오는 집이라면, 주목해 주세요! "
          "지퍼형 방풍비닐은요, 지퍼로 열고 닫아서 환기도 편해요! "
          "가격은 12,900원! 제품 정보는 프로필 링크 1번에서 확인해 보세요!")


def main():
    ap = argparse.ArgumentParser(description="목소리 샘플 비교")
    ap.add_argument("--text", default=SAMPLE)
    ap.add_argument("--voice", help="이 프리셋(또는 음성 이름)만 만들기")
    ap.add_argument("--rate")
    ap.add_argument("--pitch")
    ap.add_argument("-o", "--out", default="output_voice_test")
    a = ap.parse_args()

    out = Path(a.out)
    out.mkdir(exist_ok=True)
    names = [a.voice] if a.voice else list(tts.PRESETS)
    made = 0
    for i, name in enumerate(names, 1):
        v, r, p = tts.resolve(name, a.rate, a.pitch)
        f = out / f"{i:02d}_{name}_{r}_{p}.mp3".replace("%", "pct").replace("+", "p").replace("-", "m")
        path, dur, ok = tts.synth(a.text, f, name, a.rate, "edge", a.pitch)
        if ok:
            made += 1
            print(f"  {f.name:45s} {v} 속도 {r} 톤 {p} ({dur:.1f}초)")
        else:
            f.unlink(missing_ok=True)
            print(f"  ✘ {name}: 음성을 만들지 못했습니다 (인터넷 연결 확인)")
            break
    print(f"\n{made}개 → {out.resolve()}")
    if made and sys.platform == "win32":
        os.startfile(out.resolve())  # 탐색기로 폴더 열기


if __name__ == "__main__":
    main()
