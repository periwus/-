"""상품 1개 → 쇼츠 1편 (영상, 썸네일, 대본, 업로드 문구)."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

from . import render, tts
from .product import Product
from .script import Script, make_script, polish

COUPANG_NOTICE = "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."


def _short_name(name: str, n: int = 30) -> str:
    return name if len(name) <= n else name[:n].rstrip()


def slug(s: str) -> str:
    s = re.sub(r"[^\w가-힣]+", "_", s).strip("_")
    return s[:40] or "product"


def pinned_comment(p: Product) -> str:
    """선택용 댓글. 쇼츠 댓글 링크는 눌리지 않고 스팸으로 걸러지기 쉬워 링크 대신 번호로 안내한다."""
    pin = f"📌 {p.name} 정보는 채널 {p.cta_text}에 있어요."
    if p.is_affiliate:
        pin += f"\n({p.affiliate_notice})"
    return pin


def full_description(p: Product, s: Script) -> str:
    lines = [s.description.strip(), "", f"📌 제품 정보: 채널 {p.cta_text}"]
    if p.drama:
        lines += ["※ 영상 속 상황극은 AI로 연출한 장면이에요. 제품 정보는 판매 페이지 기준이에요."]
    if p.link:
        lines += [f"👉 {p.link}"]
    if p.is_affiliate:
        lines += ["", p.affiliate_notice]
    lines += ["", " ".join(s.hashtags)]
    return "\n".join(lines)


def _plain(text: str) -> str:
    return re.sub(r"\*\*|~~", "", text).replace("\n", " ").strip()


def threads_post(p: Product, s: Script) -> tuple[str, str]:
    """쓰레드용 본문과 첫 답글. 쓰레드는 링크가 눌리므로 파트너스 링크는 첫 답글에 둔다.
    첫 2줄이 후킹(쇼츠 첫 장면과 같은 불편 상황), 광고 표시는 맨 앞에 (공정위 추천·보증 지침)."""
    hook = _plain(s.scenes[0].caption) if s.scenes and s.scenes[0].caption else _plain(s.title)
    lines = [(f"[광고·{p.affiliate_label.replace(' ', '')}] " if p.is_affiliate else "") + hook,
             f"{p.name}, 이런 게 있더라고요.", ""]
    lines += [f"✔ {f}" for f in p.features[:3]]
    if p.price:
        lines += ["", f"가격 {p.price}원 (작성 시점 기준, 바뀔 수 있어요)"]
    lines += ["", "링크는 첫 댓글에 둘게요 👇" if p.link else "자세한 정보는 프로필 링크에 있어요"]
    reply = ""
    if p.link:
        reply = f"👉 {p.name}\n{p.link}"
        if p.is_affiliate:
            reply += f"\n\n{p.affiliate_notice}"
    return "\n".join(lines), reply


def upload_meta(p: Product, s: Script, video: Path) -> dict:
    """upload.py가 읽는 업로드 정보."""
    return {"title": s.title, "description": full_description(p, s), "tags": s.hashtags,
            "pinned_comment": pinned_comment(p), "affiliate": p.is_affiliate,
            "synthetic": bool(p.drama),
            "threads_post": threads_post(p, s)[0], "threads_reply": threads_post(p, s)[1],
            "video": video.name, "thumbnail": "thumbnail.jpg"}


def upload_text(p: Product, s: Script) -> str:
    lines = [f"[제목]\n{s.title}", "", "[설명]", full_description(p, s)]
    if p.link:
        lines += ["", "[채널 프로필 링크에 넣을 것]",
                  f"제목: {p.link_no + '번 ' if p.link_no else ''}{_short_name(p.name)}"
                  f"{f' ({p.affiliate_label})' if p.is_affiliate else ''}", f"URL: {p.link}"]
    lines += ["", "[댓글 (선택)]", pinned_comment(p)]
    post, reply = threads_post(p, s)
    lines += ["", "[쓰레드 본문]", post]
    if reply:
        lines += ["", "[쓰레드 첫 답글]", reply]
    return "\n".join(lines) + "\n"


OWN_VOICE_DIR = "브루목소리"
OWN_VOICE_EXT = (".wav", ".mp3", ".m4a")


def own_voice(out: Path, i: int) -> Path | None:
    """장면 i(0부터)의 직접 녹음 파일: <결과 폴더>/브루목소리/01.wav|.mp3|.m4a"""
    for ext in OWN_VOICE_EXT:
        f = out / OWN_VOICE_DIR / f"{i + 1:02d}{ext}"
        if f.exists():
            return f
    return None


def make_short(p: Product, out_root: Path, font: str, *, ai="auto", model="claude-opus-5-5", style="",
               voice="host2", rate=None, pitch=None, tts_engine="edge", bgm: Path | None = None,
               bgm_volume=0.12, script_file: Path | None = None, clip_volume: float = 0.0) -> Path:
    out = out_root / slug(p.name)
    work = out / "work"
    work.mkdir(parents=True, exist_ok=True)
    print(f"▶ {p.name}")

    # 1) 대본 (기존 script.json을 고쳐 다시 렌더링할 수도 있음)
    if script_file and script_file.exists():
        script, src = polish(Script.from_dict(json.loads(script_file.read_text(encoding="utf-8")))), "file"
    else:
        script, src = make_script(p, ai, model, style)
    (out / "script.json").write_text(json.dumps(script.to_dict(), ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"  · 대본: {src}, 장면 {len(script.scenes)}개")

    # 2) 이미지
    media = render.fetch_media(p.images, p.clips, work)
    drama_media = render.fetch_media([], [d["clip"] for d in p.drama], work) if p.drama else []
    drama_media = [m for m in drama_media if m.kind == "video"]
    badge_text = None
    dr = p.discount_rate()
    if dr:
        badge_text = f"{dr}% 할인 중"

    parts, total, voiced = [], 0.0, True
    for i, sc in enumerate(script.scenes):
        if sc.drama >= 0:
            if sc.drama >= len(drama_media):
                print(f"  ! 드라마 클립 {sc.drama + 1}번을 불러오지 못해 건너뜁니다")
                continue
            m = drama_media[sc.drama]
            m.cursor = 0.0
            layer = Image.new("RGBA", (render.W, render.H), (0, 0, 0, 0))
            if sc.caption:
                layer.alpha_composite(render.caption_png(sc.caption, font, 70 if i else 80, 1540))
            if p.is_affiliate:   # 광고 표시는 드라마 장면에도 (영상 처음부터 끝까지 보이게)
                layer.alpha_composite(render.tag_png("광고", font))
            layer.alpha_composite(render.tag_png("AI 연출 장면", font, 224 if p.is_affiliate else 150))
            ov = work / f"overlay_{i}.png"
            layer.save(ov)
            end = (p.drama[sc.drama].get("end") if sc.drama < len(p.drama) else None)
            dur = min(m.duration, float(end) if end else 8.5)  # end: 클립 뒤쪽 빈 부분 자르기 (초)
            audio = tts.silent(dur, work / f"voice_{i}.mp3")
            part = work / f"scene_{i}.mp4"
            render.render_clip_scene(m, ov, audio, dur, part, clip_volume=1.0)
            parts.append(part)
            total += dur
            print(f"  · 장면 {i + 1}/{len(script.scenes)} [drama] {dur:.1f}s (클립 소리 사용)")
            continue
        m = media[sc.image % len(media)]
        if m.kind == "video" and sc.start is not None and sc.start >= 0:
            m.cursor = float(sc.start)  # 여러 영상 섞기: 이 장면은 그 초부터
        canvas = work / f"canvas_{sc.image % len(media)}.png"
        if m.kind == "image" and not canvas.exists():
            render.scene_canvas(m.image).save(canvas)

        # 자막 레이어
        layer = Image.new("RGBA", (render.W, render.H), (0, 0, 0, 0))
        if sc.kind == "hook":
            layer.alpha_composite(render.caption_png(sc.caption, font, 96, 1430))
        elif sc.kind == "price":
            body_lines = [l for l in sc.caption.split("\n") if not render.is_tag_line(l)]
            many = len(body_lines) >= 3  # 드라마 모드처럼 3줄 이상이면 작게, 아래로 ([ ] 소제목 줄은 빼고 셈)
            layer.alpha_composite(render.caption_png(sc.caption, font, 66 if many else 92, 1530 if many else 1450))
        else:
            layer.alpha_composite(render.caption_png(sc.caption, font, 76, 1480))
        if badge_text and sc.kind != "hook":
            layer.alpha_composite(render.badge_png(badge_text, font, 232 if p.is_affiliate else 150))
        if p.is_affiliate:   # 왼쪽 위 작은 '광고' 표시 (공정위 추천·보증 표시)
            layer.alpha_composite(render.tag_png("광고", font))
        ov = work / f"overlay_{i}.png"
        layer.save(ov)

        # 음성: 브루목소리/01.wav 처럼 직접 녹음한 파일이 있으면 그걸 쓴다 (장면 번호 = 01부터)
        own = own_voice(out, i)
        if own:
            audio, dur, ok = own, tts.probe_duration(own), True
            print(f"    (직접 녹음 {own.name} 사용)")
        else:
            audio, dur, ok = tts.synth(sc.narration, work / f"voice_{i}.mp3", voice, rate, tts_engine, pitch)
        voiced &= ok
        dur += 0.25  # 장면 사이 숨 고르기
        part = work / f"scene_{i}.mp4"
        if m.kind == "video":
            render.render_clip_scene(m, ov, audio, dur, part, clip_volume)
        else:
            render.render_scene(canvas, ov, audio, dur, part, zoom_in=(i % 2 == 0), idx=i)
        parts.append(part)
        total += dur
        print(f"  · 장면 {i + 1}/{len(script.scenes)} [{sc.kind}] {dur:.1f}s")

    video = out / f"{slug(p.name)}.mp4"
    render.concat(parts, video, bgm, bgm_volume)

    # 썸네일
    thumb_src = drama_media[0].frame() if drama_media else media[0].frame()
    thumb = render.scene_canvas(thumb_src, scale=1).convert("RGBA")
    first = script.scenes[0].caption or script.title.split(" | ")[0]
    thumb.alpha_composite(render.caption_png(first, font, 112, 1560, style="hook"))
    thumb.convert("RGB").save(out / "thumbnail.jpg", quality=92)

    (out / "upload.txt").write_text(upload_text(p, script), encoding="utf-8")
    (out / "upload.json").write_text(json.dumps(upload_meta(p, script, video), ensure_ascii=False, indent=2),
                                     encoding="utf-8")
    print(f"  ✔ {video}  ({total:.1f}초{'' if voiced else ', 무음: TTS 연결 실패'})")
    limit = 35 if script.form == "story" else 25
    if total > limit:
        print(f"  ! {total:.0f}초: 목표({'20~35' if limit == 35 else '15~25'}초)보다 깁니다. 문장을 줄이거나 script.json을 다듬어 보세요.")
    if not p.link_no:
        print("  ! link_no(프로필 링크 번호)가 없어 '프로필 링크'로만 안내합니다.")
    return video
