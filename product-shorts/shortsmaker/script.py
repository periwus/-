"""쇼츠 대본 생성.
- ANTHROPIC_API_KEY(또는 ant 로그인)가 있으면 Claude가 상품에 맞춰 작성
- 없으면 검증된 상품쇼츠 구조(후킹→불편→기능→가격→CTA) 템플릿으로 작성
"""
from __future__ import annotations

import json
import os
import random
import re
from dataclasses import dataclass, asdict

from .product import Product
from .speech import soften


@dataclass
class Scene:
    kind: str          # hook | problem | feature | price | cta
    narration: str     # TTS로 읽을 문장
    caption: str       # 화면 자막 (**강조**는 노란색)
    image: int = 0     # 사용할 상품 이미지 번호
    drama: int = -1    # 0 이상이면 드라마 클립 번호 (클립 원래 소리를 쓰고 narration은 비움)
    start: float = -1.0  # 영상 소재일 때 몇 초부터 보여 줄지 (-1이면 앞 장면에 이어서)


@dataclass
class Script:
    title: str
    scenes: list[Scene]
    hashtags: list[str]
    description: str
    form: str = ""

    def to_dict(self):
        return {"title": self.title, "hashtags": self.hashtags, "description": self.description,
                "form": self.form, "scenes": [asdict(s) for s in self.scenes]}

    @classmethod
    def from_dict(cls, d):
        return cls(d["title"], [Scene(**s) for s in d["scenes"]], d.get("hashtags", []), d.get("description", ""),
                   d.get("form", ""))


# ---------------------------------------------------------------- 템플릿 대본
# 원칙: 불편한 상황으로 시작, 낚시·과장 문구 금지, 15~25초, 영상마다 문장 구성이 달라지게.
# (자막, 나레이션). 나레이션은 광고 문구가 아니라 옆집 사람이 알려 주듯 말한다(훈작가 말투 규칙):
# 숨 한 번 길이, ~잖아요/~거든요/~더라고요/~인데요, 느낌표·'주목해 주세요' 없이, 가격은 읽는 대로.
HOOKS_PAIN = [
    ("{pain} 때문에 고민이라면 보세요", "{pain} 때문에 고민이셨죠? 이거 한번 보세요."),
    ("{pain}, 이렇게 해결할 수 있어요", "{pain}, 이렇게 하면 되더라고요."),
    ("{pain} 신경 쓰이는 집이라면", "{pain}, 은근히 신경 쓰이잖아요."),
    ("겨울마다 {pain} 겪는 집이라면", "겨울만 되면 {pain}, 다들 한 번씩 겪으시잖아요."),
]
HOOKS_TARGET = [("{target}{iramyeon} 한 번쯤 겪는 {pain}", "{target}{iramyeon} {pain}, 한 번쯤 겪어 보셨을 거예요.")]
HOOKS_PLAIN = [("{short} 실제로 쓰는 모습이에요", "{short}, 실제로 쓰는 거 한번 볼게요."),
               ("{short}, 어떻게 쓰는지 보여드릴게요", "{short}, 이거 어떻게 쓰는 건지 보여 드릴게요.")]
CONNECT = [["", "그리고 ", "또 "], ["", "거기다 ", "그리고 "], ["", "", ""]]
CTA_SAY = ["자세한 건 {cta}에 올려 둘게요.", "{cta}에 정보 남겨 둘게요.", "궁금하시면 {cta} 보시면 돼요."]


def _cta_say(cta: str, rnd: random.Random | None = None) -> str:
    if not cta.startswith("프로필 링크"):
        return f"{cta}."
    return (rnd or random).choice(CTA_SAY).format(cta=cta)


def _first_feature_say(name: str, f: str, rnd: random.Random | None = None) -> str:
    """첫 장점: '○○는요, …!'(광고 말투) 대신 '이게 ○○인데요, …' 같은 대화체."""
    r = rnd or random
    return r.choice([f"이게 {name}인데요, {f}.",
                     f"{name}{'이라는' if _has_batchim(name) else '라는'} 건데요, {f}."])
SEASON_WORDS = ("외풍", "결로", "추위", "난방", "보온", "방한", "냉기", "웃풍", "우풍", "성에")


def _has_batchim(word: str) -> bool:
    ch = word.strip()[-1:] if word.strip() else ""
    return bool(ch) and "가" <= ch <= "힣" and (ord(ch) - 0xAC00) % 28 != 0


def _josa(word: str, with_b: str, without_b: str) -> str:
    return word + (with_b if _has_batchim(word) else without_b)


def drama_script(p: Product) -> Script:
    """드라마 클립(불편 상황·반응, 보통 8초×2) 뒤에 상품 장면 1개(이름+핵심 장점+가격+링크). 목표 22~25초."""
    scenes = [Scene("drama", "", d.get("subtitle", ""), 0, drama=i) for i, d in enumerate(p.drama)]
    short = _short(p.name)
    f = p.features[0] if p.features else ""
    cta = p.cta_text
    cta_say = _cta_say(cta)
    say = (_first_feature_say(_spoken_name(short, f), f) + " ") if f else f"이게 {short}예요. "
    lines = [f"**{short}**"] + ([f] if f else [])
    if p.price:
        dr = p.discount_rate()
        say += (f"지금 {dr}% 할인해서 {p.price}원이고요, " if dr else f"가격은 {p.price}원이고요, ") + cta_say
        lines.append((f"~~{p.original_price}원~~ " if dr else "") + f"**{p.price}원**")
        lines.append(cta)
    else:
        say += cta_say
        lines.append(f"**{cta}**")
    scenes.append(Scene("price", say, "\n".join(lines), 0))
    first = next((d.get("subtitle") for d in p.drama if d.get("subtitle")), "") or (p.pain or short)
    title = f"{first} | {short}"[:95]
    tags = ["#살림템", "#생활꿀템", "#상황극", f"#{_tag(p.name)}"]
    desc = f"{p.name}\n" + "".join(f"- {f}\n" for f in p.features)
    return Script(title, scenes, tags, desc)


FORMS = {
    "essential": "✨ 필수템형: 불편 상황 → 장점 → 가격",
    "question": "❓ 질문형: '이렇게 쓰는 거 맞나요?' (댓글 유도)",
    "criteria": "⚖️ 구매 기준형: '가격만 보고 고르지 마세요'",
    "story": "📖 발명 이야기형: 만든 사연 → 놀라운 숫자 → 해결 → 사야 할 이유",
    "friend": "👀 친구 말투형: '너 이거 봤어?' 친구한테 알려 주듯 반말로",
}

# 제목·썸네일에 쓰지 않는 센 단어 ('불쾌감 유발'·'오해 소지' 판정 방지)
HARSH_WORDS = ("충격", "익사", "참극", "경악", "소름", "끔찍", "사망", "죽음", "비극", "참사")


def has_harsh(text: str) -> bool:
    return any(w in text for w in HARSH_WORDS)


def _clip(text: str, n: int = 18) -> str:
    """단어 단위로 n자 안쪽까지 자른다."""
    text = text.strip().rstrip(".!?")
    if len(text) <= n:
        return text
    out = ""
    for w in text.split():
        if len((out + " " + w).strip()) > n:
            break
        out = (out + " " + w).strip()
    return out or text[:n]


def _story_title_part(story: str) -> str:
    """'친구를 물놀이 사고로 잃고 만들었어요' → '친구를 물놀이 사고로 잃고 만든'"""
    s = story.strip().rstrip(".!?")
    for end in ("만들었어요", "만들었대요", "만들었습니다", "만들었다", "개발했어요", "개발했대요", "개발했습니다"):
        if s.endswith(end):
            return s[: -len(end)] + ("만든" if end.startswith("만") else "개발한")
    return ""


def story_script(p: Product, rnd: random.Random) -> Script:
    """📖 발명 이야기형 (20~35초, 장면 5개): 사연 후킹(상품 이름 없음) → 공감 → 해결 + 이름 → 숫자 → 사야 할 이유.
    사연·숫자는 p.story / p.numbers에 적힌 것만 쓴다 (지어내지 않음)."""
    from .speech import soften
    n = max(1, len(p.media))
    short, story = _short(p.name), p.story.strip()
    pain, target = p.pain.strip(), p.target.strip()
    scenes = []
    # 1. 후킹: 사연 한 줄, 상품 이름 없이
    part = _story_title_part(story)
    if story and part:   # '…잃고 만들었어요' → '…잃고 만든 발명품이 있어요!'
        say = f"{part} 발명품이 있대요."
        cap = f"{part}\n**발명품**"
    elif story:
        say = soften(story.rstrip(".!?")) + ". 그렇게 나온 발명품이래요."
        cap = f"{_clip(story, 16)}…\n**그래서 만든 발명품**"
    if story and has_harsh(cap):
        cap = "**이렇게 탄생한 발명품**"
    if not story:
        say, cap = f"{short}, 어떻게 만들어졌는지 아세요?", f"**{short}**\n어떻게 만들어졌을까?"
    scenes.append(Scene("hook", say, cap, 0))
    # 2. 공감: 왜 이런 일이 생기나
    if pain:
        scenes.append(Scene("problem", rnd.choice([f"사실 {pain}, 생각보다 흔한 일이잖아요.",
                                                   f"{pain}, 다들 한 번쯤 겪어 보셨을 거예요."]),
                            f"**{pain}**\n생각보다 흔하죠", 1 % n))
    # 3. 해결 + 상품 이름
    f1 = p.features[0] if p.features else ""
    if f1:
        scenes.append(Scene("feature", _first_feature_say(_spoken_name(short, f1), f1, rnd), f"**{short}**\n{f1}", 2 % n))
    else:
        scenes.append(Scene("feature", f"그렇게 나온 게 이 {short}예요.", f"**{short}**", 2 % n))
    # 4. 놀라운 숫자 (없으면 두 번째 장점)
    nums = p.numbers[:2] or p.features[1:3]
    if nums:
        scenes.append(Scene("feature", " ".join(f"{x}." for x in nums), "\n".join(f"**{x}**" for x in nums), 3 % n))
    # 5. 사야 할 이유 + 링크 (+ 가격 짧게)
    cta = p.cta_text
    reason = (f"{target}{'이라면' if _has_batchim(target) else '라면'} 하나쯤 있으면 편하더라고요." if target
              else "하나쯤 있으면 든든하거든요.")
    say = reason + (f" 가격은 {p.price}원이고요," if p.price else "") + " " + _cta_say(cta, rnd)
    cap = "**하나쯤 챙겨 두세요**" + (f"\n{p.price}원" if p.price else "") + f"\n{cta}"
    scenes.append(Scene("cta", say, cap, 0))
    title = f"{part} 발명품, {short}" if part and not has_harsh(part) else f"{short}, 이렇게 탄생했어요"
    tags = ["#살림템", "#발명품", "#생활꿀템", f"#{_tag(p.name)}"]
    desc = f"{p.name}\n" + (f"{story}\n" if story else "") + "".join(f"- {f}\n" for f in p.features + p.numbers)
    return Script(title[:95], scenes, tags, desc, "story")


def banmal(t: str) -> str:
    """해요체 → 친구 반말: '없어요'→'없어', '이에요'→'이야', '보세요'→'봐'."""
    for a, b in (("이에요", "이야"), ("예요", "야"), ("보세요", "봐"), ("하세요", "해"), ("주세요", "줘"),
                 ("세요", "셔"), ("이래요", "이래"), ("래요", "래")):
        t = re.sub(a + r"(?=[.!?,\s]|$)", b, t)
    return re.sub(r"([가-힣])요(?=[.!?,\s]|$)", r"\1", t)


FRIEND_HOOKS = ["너 이거 봤어? {short}야.", "야, 이거 봤어? {short}.", "이거 뭔지 알아? {short}래.",
                "잠깐, 이거 봤어? {short}야."]
FRIEND_PAIN = ["{pain}, 그거 진짜 귀찮잖아.", "{pain} 때문에 맨날 신경 쓰였잖아.", "너도 {pain} 겪어 봤지?"]


def friend_script(p: Product, rnd: random.Random) -> Script:
    """친구한테 알려 주듯 반말 대화체. 첫 줄은 '너 이거 봤어? ○○야.' 식의 말 걸기."""
    n = max(1, len(p.media))
    short, pain = _short(p.name), p.pain.strip()
    hook = rnd.choice(FRIEND_HOOKS).format(short=short)
    if not _has_batchim(short):
        hook = hook.replace(f"{short}야", f"{short}야")
    else:
        hook = hook.replace(f"{short}야", f"{short}이야").replace(f"{short}래", f"{short}이래")
    scenes = [Scene("hook", hook, f"너 이거 봤어?\n**{short}**", 0)]
    if pain:
        scenes.append(Scene("problem", rnd.choice(FRIEND_PAIN).format(pain=pain), f"**{pain}**", 1 % n))
    for i, f in enumerate(p.features[:2]):
        lead = ["이거 ", "근데 "][i] if i < 2 else ""
        scenes.append(Scene("feature", lead + banmal(soften(f)) + ".", f if i else f"**{short}**\n{f}", (i + 2) % n))
    cta = p.cta_text
    cta_say = f"{cta}에 올려 둘게." if cta.startswith("프로필 링크") else f"{cta}."
    if p.price:
        t = f"가격은 {p.price}원이래. {cta_say}"
        c = f"**{p.price}원**\n{cta}"
    else:
        t, c = cta_say, f"**{cta}**"
    scenes.append(Scene("price", t, c, 0))
    title = f"너 이거 봤어? {short}"
    tags = ["#살림템", "#생활꿀템", f"#{_tag(p.name)}"]
    desc = f"{p.name}\n" + "".join(f"- {f}\n" for f in p.features)
    return Script(title[:95], scenes, tags, desc, "friend")


def template_script(p: Product, seed: int | None = None, form: str = "essential") -> Script:
    rnd = random.Random(seed if seed is not None else p.name)
    if form == "story":
        return story_script(p, rnd)
    if form == "friend":
        return friend_script(p, rnd)
    n = max(1, len(p.media))
    short = _short(p.name)
    pain, target = p.pain.strip(), p.target.strip()

    if pain:
        pool = list(HOOKS_PAIN)
        if not any(w in pain for w in SEASON_WORDS):
            pool = [h for h in pool if not h[0].startswith("겨울마다")]
        if target:
            pool += HOOKS_TARGET
    else:
        pool = HOOKS_PLAIN
    fmt = dict(pain=pain, target=target, short=short, iramyeon="이라면" if _has_batchim(target) else "라면")
    hook, hook_say = (x.format(**fmt) for x in rnd.choice(pool))
    hook_cap = _emph(hook, [pain, short])
    if form == "question":      # 후킹 공식 #96
        hook = f"{short}, 이렇게 쓰는 거 맞나요?"
        hook_say = f"{short}, 이거 이렇게 쓰는 거 맞아요?"
        hook_cap = f"{short},\n**이렇게 쓰는 거 맞나요?**"
    elif form == "criteria":    # 후킹 공식 #42
        hook = f"가격만 보고 {short} 고르지 마세요"
        hook_say = f"{short}, 가격만 보고 고르시면 안 돼요."
        hook_cap = f"**가격만 보고**\n{short} 고르지 마세요"
    scenes = [Scene("hook", hook_say, hook_cap, 0)]

    # 사용 장면: 장점 최대 3개, 첫 장면에서 제품 이름을 함께 말한다
    conn = rnd.choice(CONNECT)
    if form == "criteria":
        conn = ["", "그리고 ", "마지막으로 "]
    for i, f in enumerate(p.features[:3]):
        if form == "criteria":   # 장점을 '확인할 기준'으로 말한다 (판매 페이지 사실만)
            t = (f"제일 먼저 볼 건, {f}." if i == 0 else f"{conn[i]}{f}.")
            c = (f"**확인 1** {f}" if i == 0 else f"**확인 {i + 1}** {f}")
            scenes.append(Scene("feature", t, c, (i + 1) % n))
            continue
        if i == 0:
            say_name = _spoken_name(short, f)
            t = _first_feature_say(say_name, f, rnd)
            c = f"**{short}**\n{f}"
        else:
            t = f"{conn[i]}{f}."
            c = f
        scenes.append(Scene("feature", t, c, (i + 1) % n))

    # 마무리: 가격 + 프로필 링크 안내를 한 장면에
    cta = p.cta_text
    cta_say = _cta_say(cta, rnd)
    if p.price:
        dr = p.discount_rate()
        if dr:
            t = f"지금 {dr}% 할인해서 {p.price}원이더라고요. {cta_say}"
            c = f"~~{p.original_price}원~~ **{p.price}원**\n{_emph(cta, [cta])}"
        else:
            t = f"가격은 {p.price}원이에요. {cta_say}"
            c = f"**{p.price}원**\n{cta}"
        scenes.append(Scene("price", t, c, 0))
    else:
        scenes.append(Scene("cta", cta_say, f"**{cta}**", 0))

    title = {"question": f"{short}, 이거 이렇게 쓰는 거 맞나요...?",
             "criteria": f"가격만 보고 {short} 고르지 마세요"}.get(form) or _title(p, short, hook, rnd)
    tags = ["#살림템", "#생활꿀템", f"#{_tag(p.name)}"] + ([f"#{_tag(target)}템"] if target else [])
    desc = f"{p.name}\n" + "".join(f"- {f}\n" for f in p.features)
    return Script(title, scenes, tags, desc, form)


def _title(p: Product, short: str, hook: str, rnd: random.Random) -> str:
    """제목 돌려쓰기. hooks/hook_formulas_100.md에서 상품 쇼츠에 '◎'인 공식 중
    영상 내용과 어긋나지 않는 것만 쓴다 (22·76 필수템형, 54 옛날 방법형, 96 질문형)."""
    target, pain = p.target.strip(), p.pain.strip()
    pats = [f"{hook} | {short}"]
    if target:
        pats += [f"{target} 필수템, {short}",                              # 22
                 f"{_josa(short, '이', '가')} {target} 필수템인 이유"]      # 76
    if pain:
        pats += [f"{pain}, 설마 아직도 그냥 참고 계세요? | {short}"]       # 54 변형
    pats += [f"{short}, 이렇게 쓰는 거 맞나요?"]                           # 96 (댓글 유도)
    return rnd.choice(pats)[:95]


def _spoken_name(name: str, feature: str) -> str:
    """'뿌리는 욕실 클리너는요, 뿌리고…'처럼 같은 동사가 겹치면 앞 꾸밈말을 빼고 읽는다."""
    words, first = name.split(), (feature.split() or [""])[0]
    if len(words) > 1 and len(words[0]) >= 2 and words[0][-1] in "는은" and first.startswith(words[0][:-1]):
        return " ".join(words[1:])
    return name


def _short(name: str, n: int = 14) -> str:
    """긴 상품명은 단어 단위로 줄인다 (용량·수량 표기 등 뒤쪽을 생략)."""
    if len(name) <= n:
        return name
    out = ""
    for w in name.split():
        if len((out + " " + w).strip()) > n:
            break
        out = (out + " " + w).strip()
    return out or name[:n]


def _tag(s: str) -> str:
    return "".join(ch for ch in s if ch.isalnum())[:15]


def _emph(text: str, words: list[str]) -> str:
    for w in words:
        if w and w in text:
            return text.replace(w, f"**{w}**", 1)
    return text


# ---------------------------------------------------------------- Claude 대본
SYSTEM = """너는 한국 생활용품 쇼츠(유튜브 쇼츠·릴스) 대본 작가다. 채널은 YPP 심사에서
'오해 소지가 있는 제목'과 '반복 콘텐츠'로 거절된 적이 있으니 정직하고 영상마다 다르게 쓴다.
규칙:
- 전체 낭독 15~25초. 장면 4~5개, 장면당 낭독 1문장(짧은 구어체).
- narration은 반드시 사람이 말하는 완결된 존댓말 문장(~요)으로 끝낸다. "~없음", "~가능", "~함", "~함!" 같은
  메모체·명사형 끝맺음은 쓰지 마라(caption에서는 괜찮다).
- narration 말투는 광고 문구가 아니라 옆집 사람이 알려 주듯 자연스러운 대화체로 쓴다.
  한 문장은 숨 한 번(15자 안팎, 길면 쉼표로 끊기). 말끝은 ~잖아요/~거든요/~더라고요/~인데요/~돼요를 섞고
  같은 말끝을 연달아 쓰지 마라. 느낌표는 영상 전체에 한 번 이하. "주목해 주세요", "지금 바로", "놓치지 마세요",
  매 장면 "~는요,"로 시작하기 같은 광고 말투 금지. 가격·퍼센트는 읽는 대로 한글로 쓴다(예: 만 이천 구백 원, 삼십 퍼센트).
  써 보지 않은 경험("제가 써 보니")을 지어내지 마라. 과장·단정 표현은 금지 규칙을 따른다.
  caption은 narration을 그대로 옮기지 말고 짧게 요약한다.
- 1장면(hook)은 시청자가 겪는 불편한 상황으로 시작한다. 예: "창문 틈으로 찬바람 들어오는 집이라면".
- 흐름: hook → feature 2~3개(첫 feature에서 제품 이름을 말함) → price(가격이 있으면) 또는 cta.
- 상품 정보에 story(만든 사연)나 numbers(놀라운 숫자)가 있으면, 사연과 숫자는 그 칸에 적힌 내용만 쓴다.
  새로운 사연·통계·수치를 지어내거나 바꾸지 마라.
- title과 첫 장면 caption에는 "충격", "익사", "참극", "경악", "소름", "끔찍" 같은 센 단어를 쓰지 마라.
- 마지막 장면 낭독은 반드시 cta_text를 안내한다. 예: "자세한 건 프로필 링크 3번에 올려 둘게요."
  설명란·댓글 링크로 안내하지 마라(쇼츠에서는 눌리지 않는다).
- caption은 화면 자막: 12자 안팎 한두 줄, 핵심 단어는 **두 별표**로 감싼다. 할인 전 가격은 ~~물결~~로 감싸면 취소선이 된다. 줄바꿈은 \\n. 이모지·특수기호(✔↓👇 등)는 쓰지 마라.
- 금지: 상품 정보에 없는 효능·수치·후기·인증·사연, "보일러보다 따뜻", "난방비 X% 절약", "이거 모르면 손해",
  "난리 난", "역대급", "최고", "100%" 같은 과장·낚시 표현, 가격 충격형 후킹.
- image는 0부터 시작하는 소재 번호(media 목록 길이 미만). media에서 "video"는 상품 영상 클립이니
  후킹·사용 장면에 우선 배치하고, 가격·CTA 장면에는 "image"를 쓰는 편이 좋다.
- title은 영상 내용과 정확히 맞는 50자 이내 제목(낚시 금지), hashtags는 4~6개(#포함), description은 2~4줄 상품 설명.
- title은 아래 검증된 후킹 공식 중 영상 내용과 맞는 것을 골라 { }를 채워 쓴다 (매번 다른 공식):
  "{상황}했을 때 필수템", "빨리 알았으면 좋았을 {물건}", "아는 사람만 쟁이는 {상품}", "{물건}이 {상황} 필수템인 이유",
  "{조건}만 보고 {결정}하지 마세요", "{상황}할 때 설마 아직도 {옛날 방법}?", "{귀찮은 일} 하기 싫으면 이것 절대 버리지 마세요",
  "{방법}, 이거 이렇게 하는 거 맞나요...?", "{주제}, 너의 취향은?", "{사진}에 뭐가 빠진 거게~?"
  쓰지 않는 공식: "절대로 실패하지 않는 최고의", "역대급", "난리 난", "유명인이 찾아 헤맨", "브랜드가 속이는", 효과·신체 변화를 단정하는 공식."""


SCHEMA = {
    "type": "object",
    "additionalProperties": False,
    "required": ["title", "scenes", "hashtags", "description"],
    "properties": {
        "title": {"type": "string"},
        "description": {"type": "string"},
        "hashtags": {"type": "array", "items": {"type": "string"}},
        "scenes": {
            "type": "array",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "required": ["kind", "narration", "caption", "image"],
                "properties": {
                    "kind": {"type": "string", "enum": ["hook", "problem", "feature", "price", "cta"]},
                    "narration": {"type": "string"},
                    "caption": {"type": "string"},
                    "image": {"type": "integer"},
                },
            },
        },
    },
}


def ai_script(p: Product, model: str = "claude-opus-5-5", style: str = "") -> Script:
    import anthropic

    client = anthropic.Anthropic()
    info = {k: v for k, v in p.to_dict().items() if k not in ("images", "clips", "affiliate") and v}
    info["cta_text"] = p.cta_text
    info["media"] = ["video" if i < len(p.clips) else "image" for i in range(max(1, len(p.media)))]
    prompt = "다음 상품으로 쇼츠 대본을 써줘.\n" + json.dumps(info, ensure_ascii=False, indent=2)
    if style:
        prompt += f"\n\n추가 요청: {style}"
    resp = client.beta.messages.create(
        model=model,
        max_tokens=16000,
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
        system=SYSTEM,
        output_config={"effort": "low", "format": {"type": "json_schema", "schema": SCHEMA}},
        messages=[{"role": "user", "content": prompt}],
    )
    if resp.stop_reason == "refusal":
        raise RuntimeError("Claude가 이 상품 대본 작성을 거절했습니다.")
    text = "".join(b.text for b in resp.content if b.type == "text")
    s = Script.from_dict(json.loads(text))
    n = max(1, len(p.media))
    for sc in s.scenes:
        sc.image = min(max(sc.image, 0), n - 1)
    return s


def has_claude_credentials() -> bool:
    return bool(os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN"))


_DIG = "영일이삼사오육칠팔구"


def num_ko(n: int) -> str:
    """12900 → '만 이천 구백' (목소리가 읽기 쉽게 단위마다 띄어 쓴다)."""
    if n == 0:
        return "영"
    def four(x: int, spaced: bool = True) -> str:
        out = []
        for unit, name in ((1000, "천"), (100, "백"), (10, "십"), (1, "")):
            d = x // unit % 10
            if d:
                out.append(("" if d == 1 and name else _DIG[d]) + name)
        if len(out) >= 2 and x % 100 >= 10 and x % 10:   # 십의 자리와 일의 자리는 붙여 읽는다 (이십오)
            out[-2:] = [out[-2] + out[-1]]
        return (" " if spaced else "").join(out)
    parts = []
    for unit, name in ((10 ** 8, "억"), (10 ** 4, "만")):
        q = n // unit % 10000
        if q:
            parts.append(("" if q == 1 and name == "만" else four(q, False)) + name)
    if n % 10000:
        parts.append(four(n % 10000))
    return " ".join(parts)


def speak_numbers(t: str) -> str:
    """나레이션의 가격·퍼센트를 읽는 대로: '12,900원' → '만 이천 구백 원', '30%' → '삼십 퍼센트'."""
    t = re.sub(r"(\d{1,3}(?:,\d{3})+|\d+)\s*원", lambda m: num_ko(int(m.group(1).replace(",", ""))) + " 원", t)
    return re.sub(r"(\d+)\s*%", lambda m: num_ko(int(m.group(1))) + " 퍼센트", t)


def humanize(t: str) -> str:
    """광고 말투 줄이기: 느낌표는 첫 번째 하나만 남기고 마침표로, '주목해 주세요' 같은 말은 뺀다."""
    t = re.sub(r",?\s*주목해 주세요[.!]?", ".", t)
    first = t.find("!")
    if first >= 0:
        t = t[:first + 1] + t[first + 1:].replace("!", ".")
    return re.sub(r"\.{2,}", ".", t).strip()


def polish(s: Script) -> Script:
    """나레이션을 사람 말투로: 메모체 끝맺음(~없음→~없어요), 가격·퍼센트는 읽는 대로, 느낌표는 영상에 한 번 이하.
    자막은 그대로 둔다."""
    seen_bang = False
    for sc in s.scenes:
        if s.form == "friend":   # 친구 말투형: 반말 유지 (해요체로 바꾸지 않는다)
            t = humanize(banmal(speak_numbers(sc.narration)))
        else:
            t = humanize(speak_numbers(soften(sc.narration)))
        if "!" in t:
            if seen_bang:
                t = t.replace("!", ".")
            seen_bang = True
        sc.narration = t
    return s


def make_script(p: Product, use_ai: str = "auto", model: str = "claude-opus-5-5", style: str = "",
                form: str = "essential") -> tuple[Script, str]:
    if p.drama:  # 드라마 모드: 후킹은 드라마 클립이 맡고, 상품 부분은 짧은 템플릿으로
        return polish(drama_script(p)), "drama"
    if use_ai == "on" or (use_ai == "auto" and has_claude_credentials()):
        try:
            hint = {"question": "형식: 질문형. 첫 장면은 '이거 이렇게 쓰는 거 맞나요?'처럼 묻고 댓글을 유도한다.",
                    "criteria": "형식: 구매 기준형. 첫 장면은 '가격만 보고 고르지 마세요', 장점은 확인할 기준으로 말한다.",
                    "story": ("형식: 발명 이야기형, 20~35초, 장면 5개. hook(story를 한 줄로, 상품 이름 없이) → "
                              "problem(왜 이런 일이 생기는지 공감) → feature(해결 방식 + 상품 이름) → "
                              "feature(numbers의 숫자 장점) → cta(사야 할 이유 한 줄 + cta_text, 가격은 있으면 짧게). "
                              "존댓말 대화체 유지, 반말·'~임' 말투·느낌표 남발 금지."),
                    "friend": ("형식: 친구 말투형. narration 전체를 친한 친구에게 말하듯 반말로 쓴다(caption도 반말 가능). "
                               "첫 장면은 '너 이거 봤어? (상품 이름)야.'처럼 말을 거는 한 줄. "
                               "~잖아/~거든/~더라/~래 말끝, 짧게 끊어 말하기. 마지막은 '가격은 ○○ 원이래. 프로필 링크 N번에 올려 둘게.' 식."),
                    }.get(form, "")
            s = polish(ai_script(p, model, (style + " " + hint).strip()))
            s.form = form
            if has_harsh(s.title) or (s.scenes and has_harsh(s.scenes[0].caption)):
                fallback = template_script(p, form=form)
                if has_harsh(s.title):
                    s.title = fallback.title
                if s.scenes and has_harsh(s.scenes[0].caption):
                    s.scenes[0].caption = fallback.scenes[0].caption
            return s, "claude"
        except Exception as e:  # 네트워크/키 문제 시 템플릿으로 계속
            if use_ai == "on":
                raise
            print(f"  ! Claude 대본 실패 → 템플릿 사용 ({type(e).__name__}: {e})")
    return polish(template_script(p, form=form)), "template"
