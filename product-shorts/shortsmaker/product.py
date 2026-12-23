"""상품 정보 불러오기: JSON / CSV / 상품 페이지 URL(og 태그)."""
from __future__ import annotations

import csv
import json
import re
from dataclasses import dataclass, field, asdict
from pathlib import Path
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


@dataclass
class Product:
    name: str
    price: str = ""                 # "19,900"
    original_price: str = ""        # 할인 전 가격(선택)
    features: list[str] = field(default_factory=list)
    images: list[str] = field(default_factory=list)   # 로컬 경로 또는 URL
    clips: list[str] = field(default_factory=list)    # 상품 영상 클립 (mp4/mov 등)
    # Flow/Veo 등으로 만든 쇼츠 드라마 클립 (원래 소리·대사를 그대로 씀). 영상 맨 앞에 순서대로 붙는다.
    # 항목: "clip.mp4" 또는 {"clip": "clip.mp4", "subtitle": "화면에 띄울 대사 자막"}
    drama: list = field(default_factory=list)
    link: str = ""                  # 구매/제휴 링크
    pain: str = ""                  # 고객이 겪는 불편 ("욕실 물때")
    target: str = ""                # 타깃 ("자취생")
    link_no: str = ""               # 채널 프로필 링크 번호 ("1" → "프로필 링크 1번")
    cta: str = ""                   # 비우면 프로필 링크 번호로 자동 생성
    description: str = ""
    # 📖 발명 이야기형 전용: 판매 페이지·기사에서 확인한 사실만
    story: str = ""                 # 만든 사연·배경 ("친구를 물놀이 사고로 잃고 만들었어요")
    numbers: list[str] = field(default_factory=list)   # 놀라운 숫자 ("130kg까지 띄워요")
    affiliate: bool | None = None   # None이면 링크로 자동 판단(쿠팡)

    @property
    def platform(self) -> str:
        """제휴 링크 종류: coupang | toss | ''"""
        l = self.link.lower()
        if "coupang" in l:
            return "coupang"
        if "toss.im" in l or "toss.shop" in l:
            return "toss"
        return ""

    @property
    def is_affiliate(self) -> bool:
        if self.affiliate is not None:
            return self.affiliate
        return bool(self.platform)

    @property
    def affiliate_label(self) -> str:
        """짧은 표기: 쿠팡 파트너스 / 토스쇼핑 쉐어링크"""
        return {"toss": "토스쇼핑 쉐어링크"}.get(self.platform, "쿠팡 파트너스")

    @property
    def affiliate_notice(self) -> str:
        """대가성(경제적 이해관계) 고지 문장. 토스 문구는 토스쇼핑 안내에 맞게 확인해서 쓰세요."""
        if self.platform == "toss":
            return "이 포스팅은 토스쇼핑 쉐어링크 활동의 일환으로, 구매가 이뤄지면 일정액의 보상을 받을 수 있습니다."
        return "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."

    @property
    def cta_text(self) -> str:
        """영상 끝 안내. 쇼츠 설명란·댓글 링크는 눌리지 않아서 프로필 링크로 안내한다."""
        if self.cta:
            return self.cta
        return f"프로필 링크 {self.link_no}번" if self.link_no else "프로필 링크"

    @property
    def media(self) -> list[str]:
        """장면에 쓰는 소재 목록. 영상 클립을 앞에 둬서 첫 장면(후킹)이 움직이는 화면이 되게 한다."""
        return self.clips + self.images

    def discount_rate(self) -> int | None:
        p, o = _num(self.price), _num(self.original_price)
        if p and o and o > p:
            return round((o - p) / o * 100)
        return None

    def to_dict(self) -> dict:
        return asdict(self)


VIDEO_EXT = (".mp4", ".mov", ".m4v", ".webm", ".mkv", ".avi")


def is_video(path: str) -> bool:
    return path.split("?")[0].lower().endswith(VIDEO_EXT)


def _num(s: str) -> int | None:
    d = re.sub(r"[^\d]", "", s or "")
    return int(d) if d else None


def _split(v) -> list[str]:
    if isinstance(v, list):
        return [str(x).strip() for x in v if str(x).strip()]
    return [x.strip() for x in str(v or "").split("|") if x.strip()]


def from_dict(d: dict, base_dir: Path | None = None) -> Product:
    known = Product.__dataclass_fields__.keys()
    data = {k: v for k, v in d.items() if k in known}
    data["features"] = _split(d.get("features"))
    data["numbers"] = _split(d.get("numbers"))
    def resolve(items):
        if not base_dir:
            return items
        return [i if i.startswith("http") or Path(i).is_absolute() else str(base_dir / i) for i in items]

    imgs, clips = resolve(_split(d.get("images"))), resolve(_split(d.get("clips")))
    # images 칸에 영상 파일을 넣어도 클립으로 인식
    clips += [i for i in imgs if is_video(i)]
    data["images"] = [i for i in imgs if not is_video(i)]
    data["clips"] = clips
    drama = d.get("drama") or []
    if isinstance(drama, str):  # CSV: "a.mp4|b.mp4", 자막은 drama_subs: "자막1|자막2"
        subs = _split(d.get("drama_subs"))
        drama = [{"clip": c, "subtitle": subs[i] if i < len(subs) else ""} for i, c in enumerate(_split(drama))]
    norm = []
    for x in drama:
        x = ({"clip": x, "subtitle": ""} if isinstance(x, str)
             else {"clip": x["clip"], "subtitle": x.get("subtitle", ""), "end": x.get("end")})
        x["clip"] = resolve([x["clip"]])[0]
        norm.append(x)
    data["drama"] = norm
    if data.get("link_no") not in (None, ""):
        data["link_no"] = str(_num(str(data["link_no"])) or data["link_no"])
    for k in ("price", "original_price"):
        if data.get(k) not in (None, ""):
            n = _num(str(data[k]))
            data[k] = f"{n:,}" if n is not None else str(data[k])   # 9900 → 9,900
    if isinstance(data.get("affiliate"), str):
        data["affiliate"] = data["affiliate"].lower() in ("1", "true", "y", "yes")
    return Product(**data)


def load_products(path: str) -> list[Product]:
    p = Path(path)
    if p.suffix.lower() == ".csv":
        with p.open(encoding="utf-8-sig") as f:
            return [from_dict(row, p.parent) for row in csv.DictReader(f) if row.get("name")]
    raw = json.loads(p.read_text(encoding="utf-8"))
    items = raw if isinstance(raw, list) else [raw]
    return [from_dict(x, p.parent) for x in items]


def from_url(url: str) -> Product:
    """상품 페이지의 og 메타 태그로 이름·이미지·가격을 채운다.
    쇼핑몰에 따라 봇 차단으로 실패할 수 있으니 그땐 JSON으로 직접 입력하세요."""
    r = requests.get(url, headers={"User-Agent": UA, "Accept-Language": "ko-KR"}, timeout=20)
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")

    def meta(*names):
        for n in names:
            t = soup.find("meta", attrs={"property": n}) or soup.find("meta", attrs={"name": n})
            if t and t.get("content"):
                return t["content"].strip()
        return ""

    name = meta("og:title", "twitter:title") or (soup.title.string.strip() if soup.title else "상품")
    desc = meta("og:description", "description")
    price = meta("product:price:amount", "og:price:amount")
    imgs = [urljoin(url, m["content"]) for m in soup.find_all("meta", attrs={"property": "og:image"}) if m.get("content")]
    return Product(name=name, price=price, images=imgs, link=url, description=desc)
