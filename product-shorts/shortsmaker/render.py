"""9:16 영상 렌더링 (Pillow로 장면 그림, ffmpeg로 줌·합성·인코딩)."""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path

import requests
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

W, H, FPS = 1080, 1920, 30
YELLOW = (255, 226, 38)
WHITE = (255, 255, 255)
GRAY = (190, 190, 190)


# ------------------------------------------------------------------ 이미지 준비
def fetch_images(srcs: list[str], work: Path, allow_empty: bool = False) -> list[Image.Image]:
    imgs = []
    for s in srcs:
        try:
            if s.startswith("http"):
                r = requests.get(s, timeout=30, headers={"User-Agent": "Mozilla/5.0"})
                r.raise_for_status()
                im = Image.open(BytesIO(r.content))
            else:
                im = Image.open(s)
            imgs.append(ImageOps.exif_transpose(im).convert("RGB"))
        except Exception as e:
            print(f"  ! 이미지 불러오기 실패: {s} ({e})")
    if not imgs and not allow_empty:
        imgs = [_placeholder()]
    return imgs


@dataclass
class Media:
    kind: str                      # "image" | "video"
    image: Image.Image | None = None
    path: Path | None = None       # video
    duration: float = 0.0
    width: int = 0
    height: int = 0
    has_audio: bool = False
    cursor: float = 0.0            # 다음 장면이 이어서 쓸 위치(초)

    def frame(self) -> Image.Image:
        """썸네일·미리보기용 대표 이미지."""
        if self.kind == "image":
            return self.image
        t = min(1.0, self.duration / 3)
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", str(self.path), "-frames:v", "1",
                            "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True)
        return Image.open(BytesIO(r.stdout)).convert("RGB") if r.stdout else _placeholder()


def probe_video(path: Path) -> dict:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                          "stream=codec_type,width,height:stream_tags=rotate:stream_side_data=rotation:format=duration",
                          "-of", "json", str(path)], capture_output=True, text=True, check=True).stdout
    info = json.loads(out)
    v = next((st for st in info.get("streams", []) if st.get("codec_type") == "video"), None)
    if not v:
        raise ValueError("영상 스트림이 없습니다")
    w, h = v.get("width", 0), v.get("height", 0)
    rot = abs(int(float(v.get("tags", {}).get("rotate", 0) or
                        next((d.get("rotation", 0) for d in v.get("side_data_list", [])), 0) or 0)))
    if rot in (90, 270):  # 휴대폰 세로 촬영 영상
        w, h = h, w
    return {"w": w, "h": h, "duration": float(info["format"]["duration"]),
            "audio": any(st.get("codec_type") == "audio" for st in info["streams"])}


def fetch_media(images: list[str], clips: list[str], work: Path) -> list[Media]:
    out: list[Media] = []
    for i, c in enumerate(clips):
        try:
            path = Path(c)
            if c.startswith("http"):
                path = work / f"clip_{i}{Path(c.split('?')[0]).suffix or '.mp4'}"
                if not path.exists():
                    with requests.get(c, timeout=60, stream=True, headers={"User-Agent": "Mozilla/5.0"}) as r:
                        r.raise_for_status()
                        with path.open("wb") as f:
                            for chunk in r.iter_content(1 << 20):
                                f.write(chunk)
            info = probe_video(path)
            if info["duration"] < 0.5:
                raise ValueError("너무 짧은 영상")
            out.append(Media("video", path=path, duration=info["duration"], width=info["w"],
                             height=info["h"], has_audio=info["audio"]))
        except Exception as e:
            print(f"  ! 클립 불러오기 실패: {c} ({e})")
    out += [Media("image", image=im) for im in fetch_images(images, work, allow_empty=bool(out))]
    return out or [Media("image", image=_placeholder())]


def _placeholder() -> Image.Image:
    im = Image.new("RGB", (1000, 1000), (40, 40, 48))
    ImageDraw.Draw(im).rectangle([200, 200, 800, 800], outline=(120, 120, 130), width=12)
    return im


def _cover(im: Image.Image, w: int, h: int) -> Image.Image:
    return ImageOps.fit(im, (w, h), Image.LANCZOS)


def scene_canvas(im: Image.Image, scale: int = 2) -> Image.Image:
    """흐린 배경 + 가운데 상품 이미지. 줌 연출을 위해 2배 크기로 만든다."""
    cw, ch = W * scale, H * scale
    bg = _cover(im, cw // 8, ch // 8).filter(ImageFilter.GaussianBlur(6)).resize((cw, ch), Image.LANCZOS)
    bg = Image.blend(bg, Image.new("RGB", bg.size, (0, 0, 0)), 0.45)
    r = min(cw * 0.90 / im.width, ch * 0.55 / im.height)   # 작은 이미지도 확대
    fg = im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS)
    x = (cw - fg.width) // 2
    y = int(ch * 0.40) - fg.height // 2
    shadow = Image.new("RGBA", (fg.width + 80, fg.height + 80), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([40, 40, fg.width + 40, fg.height + 40], 30, fill=(0, 0, 0, 150))
    bg.paste(shadow.filter(ImageFilter.GaussianBlur(25)), (x - 40, y - 20), shadow.filter(ImageFilter.GaussianBlur(25)))
    mask = Image.new("L", fg.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, fg.width, fg.height], 36, fill=255)
    bg.paste(fg, (x, y), mask)
    return bg


# ------------------------------------------------------------------ 자막 그리기
TOKEN = re.compile(r"(\*\*.+?\*\*|~~.+?~~)")


# 자막 스타일: 살림픽 채널 디자인(밝은 바탕, 빨간 스티커 글자, 노란 포인트)에 맞춤
STYLES = {
    #          상자 색             기본 글자         강조 글자          취소선 글자
    "light": ((255, 255, 255, 240), (30, 30, 34), (232, 38, 43), (150, 150, 150)),
    "hook":  ((255, 216, 77, 245), (30, 30, 34), (220, 30, 36), (120, 110, 90)),
    "dark":  ((0, 0, 0, 150), WHITE, YELLOW, GRAY),          # 예전 스타일
    # 기본: 상자 없이 흰 글씨 + 검은 테두리 + 아래로 번진 그림자, 강조는 노랑
    "outline": (None, WHITE, (255, 214, 0), GRAY),
}


def _segments(line: str, style: str = "dark"):
    _, base, emph, strike = STYLES[style]
    for part in TOKEN.split(line):
        if not part:
            continue
        if part.startswith("**"):
            yield part[2:-2], emph, False
        elif part.startswith("~~"):
            yield part[2:-2], strike, True
        else:
            yield part, base, False


def _wrap(text: str, font: ImageFont.FreeTypeFont, max_w: int) -> list[str]:
    """강조 마커를 유지하면서 폭에 맞게 줄바꿈 (한글은 글자 단위)."""
    out = []
    for para in text.split("\n"):
        plain_len = lambda s: font.getlength(TOKEN.sub(lambda m: m.group(0)[2:-2], s))
        words, line = para.split(" "), ""
        for w in words:
            cand = (line + " " + w).strip()
            if plain_len(cand) <= max_w:
                line = cand
                continue
            if line:
                out.append(line)
            line = w
            while plain_len(line) > max_w:  # 아주 긴 단어는 강제로 자름
                cut = len(line)
                while cut > 1 and plain_len(line[:cut]) > max_w:
                    cut -= 1
                out.append(line[:cut])
                line = line[cut:]
        out.append(line)
    # 줄을 넘어간 강조 마커 보정
    fixed, carry = [], None
    for ln in out:
        if carry:
            ln = carry + ln
            carry = None
        for mk in ("**", "~~"):
            if ln.count(mk) % 2:
                ln += mk
                carry = mk
        fixed.append(ln)
    return [l for l in fixed if TOKEN.sub("", l).strip() or TOKEN.search(l)]


# 자막 폰트에 없을 수 있는 기호/이모지는 지운다 (빈 네모 방지)
_ALLOWED = re.compile(r"[^0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ\s.,!?%~*()+\-:'\"/&#·…]")


def is_tag_line(line: str) -> bool:
    """자막 첫 줄의 [소제목] 표시인지."""
    l = line.strip()
    return len(l) > 2 and l.startswith("[") and l.endswith("]")


def tag_sticker(draw_layer: Image.Image, tag: str, font_path: str, size: int, cx: float, bottom: float):
    """본 자막 위에 작은 빨간 스티커(흰 글씨)."""
    f = ImageFont.truetype(font_path, size)
    tw = f.getlength(tag)
    l, t, r, b = f.getbbox(tag)
    px, py = size * 0.55, size * 0.32
    rect = [cx - tw / 2 - px, bottom - (b - t) - 2 * py, cx + tw / 2 + px, bottom]
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([rect[0], rect[1] + 6, rect[2], rect[3] + 6], int(size * 0.45), fill=(0, 0, 0, 90))
    draw_layer.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
    d = ImageDraw.Draw(draw_layer)
    d.rounded_rectangle(rect, int(size * 0.45), fill=(232, 38, 43, 255))
    d.text((cx - tw / 2 - l, rect[1] + py - t), tag, font=f, fill=WHITE)


def clean_caption(text: str) -> str:
    text = text.replace("↓", " 할인 ").replace("→", " ")
    text = _ALLOWED.sub("", text)
    return re.sub(r"[ \t]+", " ", text).strip()


def caption_png(text: str, font_path: str, size: int, y_center: int, box: bool = True,
                style: str = "outline") -> Image.Image:
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    font = ImageFont.truetype(font_path, size)
    tag = None
    first, _, rest = text.partition("\n")
    if is_tag_line(first):  # 첫 줄이 [소제목]이면 작은 스티커로 따로 그린다
        tag = clean_caption(first.strip()[1:-1])
        text = rest
    text = clean_caption(text)
    lines = _wrap(text, font, W - 160)
    lh = int(size * 1.28)
    total = lh * len(lines)
    y = y_center - total // 2
    if tag:
        tag_sticker(layer, tag, font_path, max(20, int(size * 0.56)), W / 2, y - int(size * 0.35))
    box_color = STYLES[style][0]
    outline = style == "outline"
    if outline:
        box = False
    if box and lines:
        widths = [font.getlength("".join(s for s, _, _ in _segments(l, style))) for l in lines]
        bw = max(widths) + 90
        rect = [(W - bw) / 2, y - 34, (W + bw) / 2, y + total + 22]
        if style != "dark":  # 스티커처럼 살짝 그림자
            sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            ImageDraw.Draw(sh).rounded_rectangle([rect[0], rect[1] + 12, rect[2], rect[3] + 12], 34,
                                                 fill=(0, 0, 0, 90))
            layer.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
        ImageDraw.Draw(layer).rounded_rectangle(rect, 34, fill=box_color)
    d = ImageDraw.Draw(layer)
    stroke = max(6, size // 9) if outline else max(4, size // 12) if style == "dark" else 0
    if outline and lines:  # 아래로 살짝 번진 검은 그림자
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        sd, sy, off = ImageDraw.Draw(sh), y, max(4, size // 14)
        for ln in lines:
            segs = list(_segments(ln, style))
            sx = (W - sum(font.getlength(s) for s, _, _ in segs)) / 2
            for s, _, _ in segs:
                sd.text((sx, sy + off), s, font=font, fill=(0, 0, 0, 170), stroke_width=stroke, stroke_fill=(0, 0, 0, 170))
                sx += font.getlength(s)
            sy += lh
        layer.alpha_composite(sh.filter(ImageFilter.GaussianBlur(max(3, size // 12))))
    for ln in lines:
        segs = list(_segments(ln, style))
        lw = sum(font.getlength(s) for s, _, _ in segs)
        x = (W - lw) / 2
        for s, color, strike in segs:
            d.text((x, y), s, font=font, fill=color, stroke_width=stroke, stroke_fill=(0, 0, 0))
            sw = font.getlength(s)
            if strike:
                my = y + size * 0.6
                d.line([x, my, x + sw, my], fill=(232, 38, 43), width=max(4, size // 14))
            x += sw
        y += lh
    return layer


def tag_png(text: str, font_path: str, y: int = 150) -> Image.Image:
    """화면 위쪽 작은 안내 꼬리표 (예: 광고, AI 연출 장면). y: 위쪽 끝 위치."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    font = ImageFont.truetype(font_path, 38)
    tw = font.getlength(text)
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle([40, y, 40 + tw + 44, y + 64], 30, fill=(0, 0, 0, 130))
    d.text((62, y + 10), text, font=font, fill=(235, 235, 235))
    return layer


def badge_png(text: str, font_path: str, y: int = 150) -> Image.Image:
    """상단 고정 배지 (예: 상품명/할인율)."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    font = ImageFont.truetype(font_path, 54)
    tw = font.getlength(text)
    d = ImageDraw.Draw(layer)
    x0 = (W - tw) / 2 - 36
    d.rounded_rectangle([x0, y, x0 + tw + 72, y + 100], 50, fill=(232, 38, 43, 240))
    d.text(((W - tw) / 2, y + 14), text, font=font, fill=WHITE)
    return layer


# ------------------------------------------------------------------ ffmpeg
def run(cmd: list[str]):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError("ffmpeg 실패:\n" + r.stderr[-2000:])


def render_scene(canvas: Path, overlay: Path, audio: Path, dur: float, out: Path, zoom_in: bool, idx: int):
    frames = max(1, int(dur * FPS))
    if zoom_in:
        z = f"min(1+0.10*on/{frames},1.10)"
    else:
        z = f"max(1.10-0.10*on/{frames},1.0)"
    vf = (
        f"[0:v]zoompan=z='{z}':d={frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
        f":s={W}x{H}:fps={FPS},format=yuv420p[bg];"
        f"[1:v]format=rgba,fade=t=in:st=0:d=0.15:alpha=1[ov];"
        f"[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]"
    )
    run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-loop", "1", "-framerate", str(FPS), "-i", str(canvas),
        "-loop", "1", "-framerate", str(FPS), "-i", str(overlay),
        "-i", str(audio),
        "-filter_complex", vf, "-map", "[v]", "-map", "2:a",
        "-t", f"{dur:.3f}", "-r", str(FPS),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-ac", "2",
        str(out),
    ])


def render_clip_scene(m: Media, overlay: Path, audio: Path, dur: float, out: Path, clip_volume: float = 0.0):
    """영상 클립 장면. 세로 영상은 화면을 꽉 채우고, 가로·정사각 영상은 흐린 배경 위에 얹는다.
    같은 클립을 여러 장면에서 쓰면 앞 장면이 끝난 지점부터 이어서 보여준다(끝나면 처음으로)."""
    start = m.cursor if m.cursor + 0.3 < m.duration else 0.0
    m.cursor = (start + dur) % m.duration
    vertical = m.height and m.width / m.height <= 0.7
    if vertical:
        v = (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
             f"setsar=1,fps={FPS},format=yuv420p[bg];")
    else:
        fg_h = int(H * 0.55)
        v = (f"[0:v]fps={FPS},split[a][b];"
             f"[a]scale={W // 4}:{H // 4}:force_original_aspect_ratio=increase,crop={W // 4}:{H // 4},"
             f"boxblur=8:2,scale={W}:{H},eq=brightness=-0.18,setsar=1[blur];"
             f"[b]scale={W - 40}:{fg_h}:force_original_aspect_ratio=decrease,setsar=1[fg];"
             f"[blur][fg]overlay=(W-w)/2:{int(H * 0.40)}-h/2,format=yuv420p[bg];")
    v += "[1:v]format=rgba,fade=t=in:st=0:d=0.15:alpha=1[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]"
    if clip_volume > 0 and m.has_audio:
        a = (f";[0:a]volume={clip_volume},aformat=sample_rates=44100:channel_layouts=stereo[ca];"
             f"[2:a]aformat=sample_rates=44100:channel_layouts=stereo[na];"
             f"[na][ca]amix=inputs=2:duration=first:dropout_transition=0,volume=2[a]")
        amap = "[a]"
    else:
        a, amap = "", "2:a"
    run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-stream_loop", "-1", "-ss", f"{start:.3f}", "-i", str(m.path),
        "-loop", "1", "-framerate", str(FPS), "-i", str(overlay),
        "-i", str(audio),
        "-filter_complex", v + a, "-map", "[v]", "-map", amap,
        "-t", f"{dur:.3f}", "-r", str(FPS),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-ac", "2",
        str(out),
    ])


def concat(parts: list[Path], out: Path, bgm: Path | None, bgm_volume: float):
    lst = out.with_suffix(".txt")
    lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts), encoding="utf-8")
    joined = out.with_name(out.stem + "_nobgm.mp4")
    run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(joined)])
    if not bgm:
        joined.replace(out)
        return
    run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(joined), "-stream_loop", "-1", "-i", str(bgm),
        "-filter_complex",
        f"[1:a]volume={bgm_volume},aformat=sample_rates=44100:channel_layouts=stereo[m];"
        f"[0:a][m]amix=inputs=2:duration=first:dropout_transition=0,volume=2[a]",
        "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(out),
    ])
    joined.unlink(missing_ok=True)


def cache_key(*parts) -> str:
    return hashlib.md5("|".join(map(str, parts)).encode()).hexdigest()[:10]
