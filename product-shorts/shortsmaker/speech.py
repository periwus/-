"""나레이션을 사람 말투로 다듬기.

상품 장점은 보통 "냄새 걱정 없음", "식세기 사용 가능"처럼 메모체로 적는다.
화면 자막은 그대로 두고, 읽어 줄 문장만 "~없어요", "~가능해요" 같은 존댓말로 바꾼다.
이미 "~요/~다/~죠/~까"로 끝나는 문장은 건드리지 않는다.
"""
from __future__ import annotations

import re

_BASE, _JUNG, _JONG = 0xAC00, 21 * 28, 28
_POLITE_END = re.compile(r"(요|다|죠|까|네|군|세|니)$")


def _is_hangul(ch: str) -> bool:
    return "가" <= ch <= "힣"


def _split(ch: str) -> tuple[int, int, int]:
    code = ord(ch) - _BASE
    return code // _JUNG, (code % _JUNG) // _JONG, code % _JONG


def _join(cho: int, jung: int, jong: int) -> str:
    return chr(_BASE + cho * _JUNG + jung * _JONG + jong)


def _has_batchim(ch: str) -> bool:
    if _is_hangul(ch):
        return _split(ch)[2] != 0
    # 숫자는 읽는 소리 기준: 0영 1일 3삼 6육 7칠 8팔 → 받침 있음
    return ch in "013678"


def _bright(ch: str) -> bool:
    """마지막 글자의 모음이 ㅏ/ㅗ 계열이면 '아요', 아니면 '어요'."""
    return _is_hangul(ch) and _split(ch)[1] in (0, 2, 8, 9, 10, 11, 12)  # ㅏㅑㅗㅘㅙㅚㅛ


def _copula(word: str) -> str:
    """명사 뒤에 '이에요/예요'."""
    return word + ("이에요" if _has_batchim(word[-1]) else "예요")


def _soften_clause(s: str) -> str:
    """문장 하나(끝 문장부호 제외)를 존댓말로."""
    s = s.rstrip()
    if not s or _POLITE_END.search(s):
        return s
    last = s[-1]
    if not _is_hangul(last) and not last.isdigit():
        return s  # 영어·단위(ml, cm) 등으로 끝나면 그대로
    head, prev = s[:-1], s[-2] if len(s) > 1 else ""

    if s.endswith("가능"):
        return s + "해요"
    if s.endswith("기만"):                       # 헹구기만 → 헹구기만 하면 돼요
        return s + " 하면 돼요"
    if last == "함":                             # 편함 → 편해요
        return head + "해요"
    if last == "됨":                             # 분리됨 → 분리돼요
        return head + "돼요"
    if last == "임" and prev:                    # 국내산임 → 국내산이에요
        return _copula(head)
    if last == "움" and prev:                    # 가벼움 → 가벼워요
        return head + "워요"
    if last == "름" and prev and _is_hangul(prev) and not _has_batchim(prev):  # 빠름 → 빨라요
        c, v, _ = _split(prev)
        return head[:-1] + _join(c, v, 8) + ("라요" if _bright(prev) else "러요")
    if last == "음" and prev and _is_hangul(prev) and _has_batchim(prev):     # 없음 → 없어요, 좋음 → 좋아요
        return head + ("아요" if _bright(prev) else "어요")
    if last == "옴" and prev:                    # 나옴 → 나와요, 들어옴 → 들어와요
        return head + "와요"
    if last == "짐":                             # 넓어짐 → 넓어져요
        return head + "져요"
    return _copula(s)                            # 그 밖의 명사로 끝나면 → ~이에요/예요


def soften(text: str) -> str:
    """여러 문장이 든 나레이션도 문장마다 처리한다. 끝 문장부호는 유지(없으면 '!'가 아닌 '.')."""
    parts = re.split(r"([.!?…]+)", text.strip())
    out = []
    for i in range(0, len(parts), 2):
        clause = parts[i]
        punct = parts[i + 1] if i + 1 < len(parts) else ""
        if not clause.strip():
            out.append(punct)
            continue
        lead = clause[: len(clause) - len(clause.lstrip())]
        # "A는요, B" 처럼 쉼표 앞부분은 그대로 두고 끝 절만 바꾼다
        body = clause.strip()
        commas = [m.start() for m in re.finditer(r",(?!\d)", body)]  # 12,900 같은 숫자 쉼표는 제외
        if commas:
            k = commas[-1]
            body = body[:k] + ", " + _soften_clause(body[k + 1:].strip())
        else:
            body = _soften_clause(body)
        out.append(lead + body + punct)
    return "".join(out).strip()
