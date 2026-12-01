"""
lptech — dựng chữ LPTECH.

Bộ khung lấy từ serif hero (Newsreader opsz 72 / Instrument Serif) rồi nắn lại
cho sống ở cỡ nav 16–18px. Ba chỗ khác bản display:

  1. Tương phản nét hạ từ ~4:1 xuống 1,42:1 — nét mảnh của Newsreader biến mất
     ở 16px, chữ vỡ thành một dãy vạch đứng.
  2. Serif ngắn lại và dày lên, vùng bracket rút còn 6,5 đơn vị — chân tóc dài
     bị bộ raster làm mờ thành xám.
  3. Eo cao: xà H, cánh giữa E, xà T đặt ở 45,5% cap height thay vì 50%. Đây là
     chữ ký của bộ chữ, không phải hiệu chỉnh kỹ thuật.

Toạ độ: cap height = 100, baseline y = 100, capline y = 0.
"""

import math

CAP = 100.0
STEM = 14.6          # nét đứng
THIN = 10.2          # nét ngang / chỗ mỏng của cong  → tương phản 1,43:1
SL = 6.9             # serif chìa ra mỗi bên
ST = 7.8             # dày serif
BR = 6.5             # chiều cao vùng bracket
WAIST = 0.455        # eo cao — xà ngang đặt ở 45,5% cap height


def _f(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def p(*pts):
    return " ".join(_f(v) for v in pts)


# ---------------------------------------------------------------- primitives

def arc(cx, cy, rx, ry, a0, a1, first=False):
    """Cung ellipse → chuỗi cubic bezier. Góc theo độ, hệ toạ độ SVG (y xuống)."""
    a0, a1 = math.radians(a0), math.radians(a1)
    span = a1 - a0
    n = max(1, math.ceil(abs(span) / (math.pi / 2)))
    step = span / n
    k = 4 / 3 * math.tan(step / 4)
    out = []
    x0, y0 = cx + rx * math.cos(a0), cy + ry * math.sin(a0)
    if first:
        out.append(f"M {p(x0, y0)}")
    t = a0
    for _ in range(n):
        t2 = t + step
        x1, y1 = cx + rx * math.cos(t), cy + ry * math.sin(t)
        x2, y2 = cx + rx * math.cos(t2), cy + ry * math.sin(t2)
        c1x, c1y = x1 - k * rx * math.sin(t), y1 + k * ry * math.cos(t)
        c2x, c2y = x2 + k * rx * math.sin(t2), y2 - k * ry * math.cos(t2)
        out.append("C " + p(c1x, c1y, c2x, c2y, x2, y2))
        t = t2
    return " ".join(out)


def bar(x0, x1, y0, y1):
    return f"M {p(x0, y0)} L {p(x1, y0)} L {p(x1, y1)} L {p(x0, y1)} Z"


def serif_stem(x0, y_top, y_bot, stem=STEM, top=True, bot=True,
               sl_l=SL, sl_r=SL, st=ST, br=BR):
    """Nét đứng có serif hai đầu. sl_l / sl_r = 0 → bên đó không chìa ra."""
    x1 = x0 + stem
    d = []
    if top:
        d.append(f"M {p(x0 - sl_l, y_top)}")
        d.append(f"L {p(x1 + sl_r, y_top)}")
        d.append(f"L {p(x1 + sl_r, y_top + st)}")
        d.append("C " + p(x1 + sl_r * 0.48, y_top + st + br * 0.08,
                          x1, y_top + st + br * 0.38,
                          x1, y_top + st + br))
    else:
        d.append(f"M {p(x1, y_top)}")
    if bot:
        d.append(f"L {p(x1, y_bot - st - br)}")
        d.append("C " + p(x1, y_bot - st - br * 0.38,
                          x1 + sl_r * 0.48, y_bot - st - br * 0.08,
                          x1 + sl_r, y_bot - st))
        d.append(f"L {p(x1 + sl_r, y_bot)}")
        d.append(f"L {p(x0 - sl_l, y_bot)}")
        d.append(f"L {p(x0 - sl_l, y_bot - st)}")
        d.append("C " + p(x0 - sl_l * 0.48, y_bot - st - br * 0.08,
                          x0, y_bot - st - br * 0.38,
                          x0, y_bot - st - br))
    else:
        d.append(f"L {p(x1, y_bot)}")
        d.append(f"L {p(x0, y_bot)}")
    if top:
        d.append(f"L {p(x0, y_top + st + br)}")
        d.append("C " + p(x0, y_top + st + br * 0.38,
                          x0 - sl_l * 0.48, y_top + st + br * 0.08,
                          x0 - sl_l, y_top + st))
    else:
        d.append(f"L {p(x0, y_top)}")
    d.append("Z")
    return " ".join(d)


# -------------------------------------------------------------------- glyphs

def glyph_L():
    w = 62.0
    paths = [
        serif_stem(0, 0, CAP, top=True, bot=False),
        bar(0, w, CAP - THIN, CAP),                       # cánh dưới
        bar(-SL, 0, CAP - ST, CAP),                       # serif chân trái
        bar(w - ST * 0.95, w, CAP - THIN - 8.6, CAP),     # cờ hất lên ở mút cánh
    ]
    return paths, w + 2.0


def glyph_P():
    w = 57.0
    bowl_h = 60.0
    cx, cy = STEM, bowl_h / 2.0
    rx_o, ry_o = w - STEM, bowl_h / 2.0
    rx_i, ry_i = rx_o - 15.0, ry_o - THIN
    d = [arc(cx, cy, rx_o, ry_o, -90, 90, first=True),
         f"L {p(cx, bowl_h - THIN)}",
         arc(cx, cy, rx_i, ry_i, 90, -90),
         "Z"]
    return [serif_stem(0, 0, CAP, top=True, bot=True), " ".join(d)], w + 2.0


def glyph_T():
    w = 67.0
    sx = (w - STEM) / 2.0
    paths = [
        serif_stem(sx, THIN * 0.5, CAP, top=False, bot=True),
        bar(0, w, 0, THIN),                                # xà ngang
        bar(0, ST * 0.95, 0, THIN + 8.6),                  # serif thõng, mút trái
        bar(w - ST * 0.95, w, 0, THIN + 8.6),              # mút phải
    ]
    return paths, w + 2.0


def glyph_E():
    w = 61.0
    mid = CAP * WAIST - THIN * 0.46                        # eo cao
    mid_w = w * 0.795
    paths = [
        serif_stem(0, 0, CAP, top=True, bot=True, sl_r=0.0),
        bar(0, w, 0, THIN),
        bar(0, mid_w, mid, mid + THIN * 0.90),
        bar(0, w, CAP - THIN, CAP),
        bar(w - ST * 0.95, w, 0, THIN + 8.2),
        bar(mid_w - ST * 0.88, mid_w, mid - 3.1, mid + THIN * 0.90 + 3.1),
        bar(w - ST * 0.95, w, CAP - THIN - 8.2, CAP),
    ]
    return paths, w + 2.0


def glyph_C():
    w = 70.0
    cx, cy = w / 2.0, CAP / 2.0
    rx_o, ry_o = w / 2.0, CAP / 2.0
    rx_i, ry_i = rx_o - 15.4, ry_o - THIN
    a_top, a_bot = -54.0, 54.0                             # khẩu độ mở, cắt xiên
    d = [arc(cx, cy, rx_o, ry_o, 360 + a_top, 90, first=True),
         arc(cx, cy, rx_o, ry_o, 90, a_bot)]
    # mút dưới: cắt phẳng theo phương đứng
    xi = cx + rx_i * math.cos(math.radians(a_bot + 5))
    yi = cy + ry_i * math.sin(math.radians(a_bot + 5))
    d.append(f"L {p(xi, yi)}")
    d.append(arc(cx, cy, rx_i, ry_i, a_bot + 5, 360 + a_top - 5))
    d.append("Z")
    return [" ".join(d)], w + 2.0


def glyph_H():
    w = 77.0
    mid = CAP * WAIST - THIN * 0.46                        # eo cao
    paths = [
        serif_stem(0, 0, CAP, top=True, bot=True),
        serif_stem(w - STEM, 0, CAP, top=True, bot=True),
        bar(STEM, w - STEM, mid, mid + THIN),
    ]
    return paths, w + 2.0


GLYPHS = {"L": glyph_L, "P": glyph_P, "T": glyph_T,
          "E": glyph_E, "C": glyph_C, "H": glyph_H}


# --------------------------------------------------------------------- word

def translate(d, dx, dy=0.0):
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
                out.append(_f(float(tokens[i]) + dx))
                out.append(_f(float(tokens[i + 1]) + dy))
                i += 2
        else:
            i += 1
    return " ".join(out)


# Kern tay: cặp nào cần siết hoặc nới so với tracking chung.
KERN = {"LP": -1.5, "TE": -2.0, "CH": -0.5, "EC": -1.0}


def build_word(word="LPTECH", tracking=14.0):
    out, x = [], 0.0
    for i, ch in enumerate(word):
        paths, adv = GLYPHS[ch]()
        for d in paths:
            out.append(translate(d, x))
        if i < len(word) - 1:
            x += adv + tracking + KERN.get(word[i:i + 2], 0.0)
        else:
            x += adv
    return " ".join(out), x
