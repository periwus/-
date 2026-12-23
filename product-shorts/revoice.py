"""다 만든 영상의 목소리만 새 대본으로 바꾼다 (화면·자막은 그대로).

사용법:  py revoice.py examples/ironman_earbuds/voice.json  [영상파일]
voice.json: {"video": 영상, "voice": "host2", "keep_original": 0~1(원래 소리 크기, 0이면 끔),
             "lines": [{"start": 초, "text": 대사}, ...]}
결과: 같은 폴더에 <영상이름>_새목소리.mp4 / 대사가 다음 줄 시작을 넘으면 경고를 보여 준다.
"""
import json
import subprocess
import sys
from pathlib import Path

from shortsmaker import tts


def main():
    cfg_path = Path(sys.argv[1])
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    video = Path(sys.argv[2]) if len(sys.argv) > 2 else cfg_path.parent / cfg["video"]
    if not video.exists():
        sys.exit(f"영상이 없어요: {video}")
    total = tts.probe_duration(video)
    work = video.parent / "_revoice"
    work.mkdir(exist_ok=True)
    lines = sorted(cfg["lines"], key=lambda x: x["start"])
    inputs, filters, real = ["-i", str(video)], [], True
    for i, ln in enumerate(lines):
        wav, dur, ok = tts.synth(ln["text"], work / f"{i:02d}.mp3", cfg.get("voice", "host2"))
        real &= ok
        nxt = lines[i + 1]["start"] if i + 1 < len(lines) else total
        end = ln["start"] + dur
        mark = "  ⚠️ 다음 줄과 겹쳐요" if end > nxt + 0.05 else ""
        print(f"{i + 1}. {ln['start']:5.1f}s ~ {end:5.1f}s ({dur:.1f}초) {ln['text']}{mark}")
        inputs += ["-i", str(wav)]
        filters.append(f"[{i + 1}:a]adelay={int(ln['start'] * 1000)}:all=1[v{i}]")
    mix = "".join(f"[v{i}]" for i in range(len(lines)))
    keep = float(cfg.get("keep_original", 0))
    if keep > 0:
        filters.append(f"[0:a]volume={keep}[o]")
        mix += "[o]"
    n = len(lines) + (1 if keep > 0 else 0)
    filters.append(f"{mix}amix=inputs={n}:duration=longest:normalize=0,apad,atrim=0:{total:.3f}[a]")
    out = video.with_name(video.stem + "_새목소리.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", ";".join(filters),
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", str(out)], check=True)
    print(f"\n완성: {out}" + ("" if real else "\n(목소리 연결이 안 돼서 무음으로 만들어졌어요. 인터넷 연결을 확인해 주세요.)"))


if __name__ == "__main__":
    main()
