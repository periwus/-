"""나레이션 음성. edge-tts(무료 MS 한국어 음성) 사용, 실패 시 무음으로 대체."""
from __future__ import annotations

import asyncio
import os
import re
import subprocess
from pathlib import Path

VOICES = {
    "sunhi": "ko-KR-SunHiNeural",     # 여성
    "injoon": "ko-KR-InJoonNeural",   # 남성
    "hyunsu": "ko-KR-HyunsuMultilingualNeural",
}

# 목소리 프리셋: (음성, 속도, 톤 높이). 속도를 올리고 톤을 살짝 높이면 쇼호스트처럼 밝게 들린다.
# voice_test.py로 샘플을 만들어 직접 듣고 고르세요.
PRESETS = {
    "host":        ("ko-KR-SunHiNeural", "+22%", "+6Hz"),     # 밝은 여성 쇼호스트
    "host2":       ("ko-KR-SunHiNeural", "+38%", "+10Hz"),    # 더 빠르고 높게 (기본, 진형님 선택)
    "host_m":      ("ko-KR-InJoonNeural", "+18%", "+4Hz"),    # 남성 쇼호스트
    "host_hyunsu": ("ko-KR-HyunsuMultilingualNeural", "+15%", "+2Hz"),
    "calm":        ("ko-KR-SunHiNeural", "+12%", "+0Hz"),     # 예전 기본 (차분함)
    "friend":      ("ko-KR-SunHiNeural", "+20%", "+0Hz"),     # 친구 말투형 기본: 덜 빠르고 원래 톤이라 발음이 또렷함
    # 다국어 음성: 한국어도 읽고 억양이 풍부한 편이지만 발음이 어색할 수 있음 (실험용)
    "ava":         ("en-US-AvaMultilingualNeural", "+12%", "+0Hz"),
    "andrew":      ("en-US-AndrewMultilingualNeural", "+12%", "+0Hz"),
}


def resolve(voice: str, rate: str | None = None, pitch: str | None = None) -> tuple[str, str, str]:
    """프리셋 이름이나 음성 이름을 (음성, 속도, 톤)으로. rate/pitch를 주면 프리셋 값을 덮어쓴다."""
    if voice in PRESETS:
        v, r, p = PRESETS[voice]
    else:
        v, r, p = VOICES.get(voice, voice), "+12%", "+0Hz"
    return v, rate or r, pitch or p


def probe_duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def _clean(text: str) -> str:
    text = re.sub(r"[*~]+", "", text)
    return text.replace("✔", "").replace("👇", "").strip()


async def _edge(text: str, voice: str, rate: str, pitch: str, out: Path):
    import edge_tts

    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    comm = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, proxy=proxy)
    await comm.save(str(out))


def silent(duration: float, out: Path) -> Path:
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
         "-t", f"{duration:.2f}", "-c:a", "libmp3lame", "-q:a", "6", str(out)],
        check=True,
    )
    return out


_EDGE_DOWN = False


_SINO = dict(zip("123456789", ["일", "이", "삼", "사", "오", "육", "칠", "팔", "구"]))


def _read_link_no(text: str) -> str:
    """'프로필 링크 2번'을 '두 번'이 아니라 '이 번'으로 읽게 한다 (화면 자막은 그대로 2번)."""
    return re.sub(r"(링크|번호)\s*([1-9])\s*번", lambda m: f"{m.group(1)} {_SINO[m.group(2)]} 번", text)


def synth(text: str, out: Path, voice: str = "host2", rate: str | None = None, engine: str = "edge",
          pitch: str | None = None) -> tuple[Path, float, bool]:
    """음성 파일을 만들고 (경로, 길이초, 실제음성여부)를 반환."""
    global _EDGE_DOWN
    text = _clean(text)
    text = _read_link_no(text)
    if engine == "edge" and not _EDGE_DOWN:
        try:
            v, r, p = resolve(voice, rate, pitch)
            asyncio.run(_edge(text, v, r, p, out))
            if out.exists() and out.stat().st_size > 1000:
                return out, probe_duration(out), True
        except Exception as e:
            _EDGE_DOWN = True  # 한 번 실패하면 이후 장면은 바로 무음 처리
            print(f"  ! TTS 연결 실패 → 이후 무음으로 대체 ({type(e).__name__}: {e})")
    # 무음 대체: 글자 수로 읽는 시간 추정 (약 7자/초)
    dur = max(1.8, len(text) / 7.0 + 0.4)
    return silent(dur, out), dur, False
