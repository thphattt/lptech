"""Sinh toàn bộ file logo lptech từ bộ chữ đã dựng."""

import math
import glyphs as G
from glyphs import CAP, STEM, THIN, SL, ST, BR, bar, arc, serif_stem, _f, p, translate

OUT = "assets/"

# ---------------------------------------------------------------- monogram

def monogram_paths():
    """Ligature LP — thân P đứng trên cánh L.

    Ba phương án đã dựng và so ở cỡ 16–48px: cạnh nhau (đọc được nhưng vô danh),
    lồng P thu nhỏ (đọc thành "Ip", loại), và chồng cùng cap height — chọn cái
    này. Chân serif của P chìm vào cánh L thành một khối liền: đó là chỗ duy
    nhất trong hệ nhận diện hai chữ dính vào nhau, nên nó là dấu vân tay.
    """
    arm_w = 78.0
    px = 40.0                                     # P dịch sang phải, đè lên cánh L
    L = [serif_stem(0, 0, CAP, top=True, bot=False),
         bar(0, arm_w, CAP - THIN, CAP),
         bar(-SL, 0, CAP - ST, CAP),
         bar(arm_w - ST * 0.95, arm_w, CAP - THIN - 8.6, CAP)]
    P = [translate(d, px) for d in G.glyph_P()[0]]
    return L + P, px + 57.0


# ------------------------------------------------------------------- writers

def svg(body, vb, width=None, extra=""):
    w = f' width="{width}"' if width else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{w} '
            f'fill="none"{extra}>\n{body}\n</svg>\n')


def path(d, fill="currentColor"):
    return f'  <path fill="{fill}" d="{d}"/>'


def scale_path(d, k, dx, dy):
    """Nhân path với hệ số k rồi dịch — dùng để nhúng chữ vào ô knockout."""
    import re
    tokens = re.findall(r"[MLCZ]|-?\d*\.?\d+", d)
    out, i = [], 0
    while i < len(tokens):
        t = tokens[i]
        if t in "MLCZ":
            out.append(t)
            i += 1
            n = {"M": 2, "L": 2, "C": 6, "Z": 0}[t]
            for _ in range(n // 2):
                out.append(_f(float(tokens[i]) * k + dx))
                out.append(_f(float(tokens[i + 1]) * k + dy))
                i += 2
        else:
            i += 1
    return " ".join(out)


def write(name, content):
    import os
    os.makedirs(OUT, exist_ok=True)
    open(OUT + name, "w", encoding="utf-8").write(content)
    return OUT + name


# ------------------------------------------------------------------- outputs

def main():
    files = []

    # 1 · wordmark ---------------------------------------------------------
    d, w = G.build_word("LPTECH", tracking=14.0)
    files.append(write("lptech-wordmark.svg", svg(
        path(d), f"0 0 {_f(w)} 100",
        extra=' role="img" aria-label="LPTECH"')))

    # 2 · monogram trần (không khung) --------------------------------------
    mono, mw = monogram_paths()
    mono_d = " ".join(mono)
    files.append(write("lptech-monogram.svg", svg(
        path(mono_d), f"{_f(-SL)} 0 {_f(mw + SL)} 100",
        extra=' role="img" aria-label="lptech"')))

    # 3 · monogram trong khung bo — dùng cho avatar, favicon ---------------
    box = 128.0
    gh = 74.0                                   # cao chữ trong khung
    s = gh / CAP
    gw = (mw + SL) * s
    tx = (box - gw) / 2.0 + SL * s
    ty = (box - gh) / 2.0
    # Ô knockout: chữ là lỗ thủng trên ô. Dùng <mask> chứ KHÔNG dùng
    # fill-rule="evenodd" — các nét trong chữ chồng lên nhau (cờ hất của L nằm
    # trong cánh L, serif chân P nằm trên cánh L), evenodd sẽ triệt tiêu chỗ
    # chồng thành lỗ vụn. Mask cộng hình, không đếm lần cắt.
    r = 28.0
    knock = (f'  <mask id="lp-knock" maskUnits="userSpaceOnUse" '
             f'x="0" y="0" width="{_f(box)}" height="{_f(box)}">\n'
             f'    <rect width="{_f(box)}" height="{_f(box)}" rx="{_f(r)}" fill="#fff"/>\n'
             f'    <g transform="translate({_f(tx)} {_f(ty)}) scale({s:.4f})">\n'
             f'      <path fill="#000" d="{mono_d}"/>\n'
             f'    </g>\n'
             f'  </mask>\n'
             f'  <rect width="{_f(box)}" height="{_f(box)}" rx="{_f(r)}" '
             f'fill="currentColor" mask="url(#lp-knock)"/>')
    tile = (f'  <rect width="{_f(box)}" height="{_f(box)}" rx="{_f(r)}" fill="#000000"/>\n'
            f'  <g transform="translate({_f(tx)} {_f(ty)}) scale({s:.4f})">\n'
            f'    <path fill="#FFFFFF" d="{mono_d}"/>\n'
            f'  </g>')
    files.append(write("lptech-mark.svg", svg(
        knock, f"0 0 {_f(box)} {_f(box)}",
        extra=' role="img" aria-label="lptech"')))
    files.append(write("lptech-mark-tile.svg", svg(
        tile, f"0 0 {_f(box)} {_f(box)}",
        extra=' role="img" aria-label="lptech"')))

    # 4 · lockup ngang: mark + wordmark ------------------------------------
    #    Chiều cao mark = 1,52 × cap height của wordmark. Khe = 0,62 cap height.
    cap_lock = 100.0
    mark_h = 152.0
    gap = 62.0
    ms = mark_h / box
    mark_w = box * ms
    word_x = mark_w + gap
    word_y = (mark_h - cap_lock) / 2.0
    lock = (f'  <g transform="scale({ms:.4f})">\n'
            f'{knock}\n'
            f'  </g>\n'
            f'  <g transform="translate({_f(word_x)} {_f(word_y)})">\n'
            f'    <path fill="currentColor" d="{d}"/>\n'
            f'  </g>')
    files.append(write("lptech-lockup.svg", svg(
        lock, f"0 0 {_f(word_x + w)} {_f(mark_h)}",
        extra=' role="img" aria-label="LPTECH"')))

    # 5 · favicon SVG ------------------------------------------------------
    files.append(write("favicon.svg", svg(
        tile, f"0 0 {_f(box)} {_f(box)}")))

    print("\n".join(files))
    return dict(word_d=d, word_w=w, mono_d=mono_d, mono_w=mw, tile=tile,
                box=box, tx=tx, ty=ty, s=s)


if __name__ == "__main__":
    main()
