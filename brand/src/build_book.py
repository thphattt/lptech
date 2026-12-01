"""Sinh trang brand book — BRAND.html"""

import glyphs as G
import build_assets as B
from glyphs import CAP, SL, _f

WD, WW = G.build_word("LPTECH")
MONO, MW = B.monogram_paths()
MD = " ".join(MONO)
BOX, GH = 128.0, 74.0
S = GH / CAP
GW = (MW + SL) * S
TX = (BOX - GW) / 2 + SL * S
TY = (BOX - GH) / 2

_n = [0]


def wordmark(style="", color="currentColor"):
    return (f'<svg viewBox="0 0 {WW:.1f} 100" style="{style}" fill="none" '
            f'role="img" aria-label="LPTECH"><path fill="{color}" d="{WD}"/></svg>')


def monogram(style="", color="currentColor"):
    return (f'<svg viewBox="{-SL:.1f} 0 {MW + SL:.1f} 100" style="{style}" fill="none" '
            f'aria-hidden="true"><path fill="{color}" d="{MD}"/></svg>')


def tile(style="", paper="#000000", ink="#FFFFFF", radius=28):
    return (f'<svg viewBox="0 0 {BOX:.0f} {BOX:.0f}" style="{style}" aria-hidden="true">'
            f'<rect width="{BOX:.0f}" height="{BOX:.0f}" rx="{radius}" fill="{paper}"/>'
            f'<g transform="translate({TX:.2f} {TY:.2f}) scale({S:.4f})">'
            f'<path fill="{ink}" d="{MD}"/></g></svg>')


def knock(style="", color="currentColor", radius=28):
    _n[0] += 1
    i = f"k{_n[0]}"
    return (f'<svg viewBox="0 0 {BOX:.0f} {BOX:.0f}" style="{style}" aria-hidden="true">'
            f'<mask id="{i}" maskUnits="userSpaceOnUse" x="0" y="0" '
            f'width="{BOX:.0f}" height="{BOX:.0f}">'
            f'<rect width="{BOX:.0f}" height="{BOX:.0f}" rx="{radius}" fill="#fff"/>'
            f'<g transform="translate({TX:.2f} {TY:.2f}) scale({S:.4f})">'
            f'<path fill="#000" d="{MD}"/></g></mask>'
            f'<rect width="{BOX:.0f}" height="{BOX:.0f}" rx="{radius}" '
            f'fill="{color}" mask="url(#{i})"/></svg>')


def lockup(h=64, color="currentColor"):
    mark_h, gap = 152.0, 62.0
    ms = mark_h / BOX
    wx = BOX * ms + gap
    wy = (mark_h - 100) / 2
    _n[0] += 1
    i = f"L{_n[0]}"
    return (f'<svg viewBox="0 0 {wx + WW:.1f} {mark_h:.0f}" style="height:{h}px" '
            f'role="img" aria-label="LPTECH">'
            f'<mask id="{i}" maskUnits="userSpaceOnUse" x="0" y="0" '
            f'width="{BOX * ms:.1f}" height="{mark_h:.0f}">'
            f'<rect width="{BOX * ms:.1f}" height="{mark_h:.0f}" rx="{28 * ms:.1f}" fill="#fff"/>'
            f'<g transform="scale({ms:.4f}) translate({TX:.2f} {TY:.2f}) scale({S:.4f})">'
            f'<path fill="#000" d="{MD}"/></g></mask>'
            f'<rect width="{BOX * ms:.1f}" height="{mark_h:.0f}" rx="{28 * ms:.1f}" '
            f'fill="{color}" mask="url(#{i})"/>'
            f'<g transform="translate({wx:.1f} {wy:.1f})"><path fill="{color}" d="{WD}"/></g></svg>')


# ---------------------------------------------------------------- fragments

def size_strip():
    cells = "".join(
        f'<div class="szc"><div class="szbox">{tile(style=f"width:{z}px;height:{z}px", radius=28 if z > 24 else 24)}</div>'
        f'<span>{z}</span></div>' for z in (16, 20, 24, 32, 48, 64, 96))
    return f'<div class="strip">{cells}</div>'


def cap_strip():
    rows = "".join(
        f'<div class="capr">{wordmark(style=f"height:{h}px;color:#fff")}'
        f'<span>cap {h}px{" — sàn nav" if h == 13 else ""}'
        f'{" — sàn tuyệt đối" if h == 10 else ""}</span></div>'
        for h in (10, 13, 16, 20, 28))
    return f'<div class="caps">{rows}</div>'


DONT = [
    ("Không đổi khoảng giãn",
     "Wordmark là hình vẽ, không phải chữ gõ. Giãn thêm hay siết lại làm hỏng phần kern tay ở cặp T-E và L-P.",
     "stretch"),
    ("Không đổ gradient lên logo",
     "Gradient <code>background-clip</code> chỉ dành cho heading hero. Logo luôn một màu đặc — cả trang đúng một vệt sáng ở đúng một chỗ.",
     "grad"),
    ("Không tô accent lên logo",
     "Periwinkle <code>#C3C5FF</code> là màu của hành động: link, viền focus, nút. Logo mang nó thì mất chức năng phân biệt.",
     "accent"),
    ("Không thêm bóng đổ",
     "<code>.text-halo</code> tồn tại vì hero có nền Prism động. Logo đứng trên nền phẳng, đổ bóng thành trang trí thừa.",
     "shadow"),
    ("Không kéo méo tỷ lệ",
     "Wordmark khoá ở 4,71 : 1. Ô mark khoá ở 1 : 1.",
     "skew"),
    ("Không đặt lên nền lộn xộn",
     "Cần ảnh nền thì phủ một lớp đen phẳng ≥ 45% trước — cùng luật với <code>.hero-scrim</code>.",
     "busy"),
]


def dont_grid():
    items = []
    for title, body, kind in DONT:
        if kind == "stretch":
            demo = wordmark(style="height:26px;color:#6e7490;transform:scaleX(1.35);transform-origin:left")
        elif kind == "grad":
            demo = (f'<svg viewBox="0 0 {WW:.1f} 100" style="height:26px" aria-hidden="true">'
                    f'<defs><linearGradient id="gbad" x1="0" y1="0" x2="0" y2="1">'
                    f'<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8b8df7"/>'
                    f'</linearGradient></defs><path fill="url(#gbad)" d="{WD}"/></svg>')
        elif kind == "accent":
            demo = wordmark(style="height:26px;color:#c3c5ff")
        elif kind == "shadow":
            demo = wordmark(style="height:26px;color:#6e7490;filter:drop-shadow(0 3px 7px rgba(195,197,255,.8))")
        elif kind == "skew":
            demo = wordmark(style="height:26px;color:#6e7490;transform:skewX(-13deg)")
        else:
            demo = ('<span style="display:inline-block;padding:8px 12px;border-radius:6px;'
                    'background:repeating-linear-gradient(45deg,#3a3350 0 9px,#5c4f7a 9px 18px)">'
                    + wordmark(style="height:26px;color:#6e7490") + "</span>")
        items.append(
            f'<div class="dont"><div class="dont-demo">{demo}</div>'
            f'<h4>{title}</h4><p>{body}</p></div>')
    return "".join(items)


COLORS = [
    ("--background", "#000000", "Giấy. Mọi nền dưới fold.", "paper"),
    ("--ink-100", "#FFFFFF", "Logo, heading, chữ chính.", "ink"),
    ("--ink-72", "#C9CCE0", "Chữ phụ trên nền đen phẳng.", "ink"),
    ("--ink-52", "#9BA0BC", "Nhãn, chú thích. Không đặt lên hero.", "ink"),
    ("--accent", "#C3C5FF", "Link, viền focus, nút. Không bao giờ lên logo.", "accent"),
    ("--accent-dim", "#8B8DF7", "Viền, nền fill. Không dùng cho chữ.", "accent"),
    ("--line-flat", "rgba(255,255,255,.09)", "Kẻ mảnh dưới fold.", "line"),
]


def color_rows():
    out = []
    for tok, val, note, _ in COLORS:
        sw = (f'<span class="sw" style="background:{val};'
              f'{"border:1px solid rgba(255,255,255,.22)" if val == "#000000" else ""}"></span>')
        out.append(f"<tr><td>{sw}<code>{tok}</code></td><td><code>{val}</code></td><td>{note}</td></tr>")
    return "".join(out)


OG_B64 = open("assets/og-image.b64").read().strip()

# --------------------------------------------------------------------- page

HTML = f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nhận diện thương hiệu — lptech</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300;6..72,400;6..72,500&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
/* Hallmark · macrostructure: Long Document (hệ đã khoá — diversification tạm dừng)
 * genre: atmospheric · theme: studied-DNA (source: D:\\lptech\\design.md + tokens.css)
 * nav: none (tài liệu, không phải trang site) · footer: Ft5 statement
 * enrichment: none — logo tự nó là hình
 * pre-emit critique: P5 H5 E5 S5 R5 V4
 */
:root{{
  --paper:#000; --ink-100:#fff; --ink-88:#e8eaf6; --ink-72:#c9cce0;
  --ink-52:#9ba0bc; --ink-38:#6e7490;
  --accent:#c3c5ff; --accent-dim:#8b8df7;
  --tile:rgba(255,255,255,.025); --tile-2:rgba(255,255,255,.05);
  --line:rgba(255,255,255,.09); --line-2:rgba(255,255,255,.18);
  --font-sans:"Inter",ui-sans-serif,system-ui,sans-serif;
  --font-display:"Newsreader",ui-serif,Georgia,serif;
  --ease:cubic-bezier(.16,1,.3,1);
  --sp:4px;
}}
*{{box-sizing:border-box}}
html,body{{overflow-x:clip}}
body{{margin:0;background:var(--paper);color:var(--ink-88);font-family:var(--font-sans);
  font-weight:300;font-size:16px;line-height:1.62;-webkit-font-smoothing:antialiased}}
::selection{{background:#fff;color:#000}}
.wrap{{max-width:1060px;margin:0 auto;padding:0 24px}}
h1,h2,h3,h4{{margin:0;color:var(--ink-100);font-weight:400;line-height:1.18;
  padding-block-start:.1em;overflow-wrap:anywhere}}
h1,h2{{font-family:var(--font-display);font-variation-settings:'opsz' 72}}
h3,h4{{font-family:var(--font-sans);font-weight:500;line-height:1.3}}
p{{margin:0 0 .8em;max-width:66ch}}
code{{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.86em;
  color:var(--accent);background:rgba(195,197,255,.09);padding:1px 5px;border-radius:4px}}
a{{color:var(--accent)}}

.mast{{padding:88px 0 56px;border-bottom:1px solid var(--line)}}
.eyebrow{{font-size:.6875rem;letter-spacing:.2em;text-transform:uppercase;
  color:var(--ink-52);font-weight:500;margin-bottom:22px}}
.mast h1{{font-size:clamp(2.1rem,5vw,3.4rem);letter-spacing:-.015em;
  background:linear-gradient(180deg,#fff 0%,rgba(240,242,252,.95) 50%,rgba(216,220,242,.72) 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}}
.mast .lede{{margin-top:20px;color:var(--ink-72);font-size:1.0625rem;max-width:62ch}}
.meta{{margin-top:28px;display:flex;flex-wrap:wrap;gap:8px 10px;font-size:.75rem;color:var(--ink-52)}}
.meta span{{border:1px solid var(--line);border-radius:999px;padding:4px 11px}}

section{{padding:64px 0;border-bottom:1px solid var(--line)}}
.shead{{display:flex;align-items:baseline;gap:14px;margin-bottom:10px}}
@media(max-width:560px){{.shead{{flex-direction:column;gap:4px}}}}
.snum{{font-size:.6875rem;letter-spacing:.18em;color:var(--accent);font-weight:600}}
.shead h2{{font-size:1.6rem}}
.sub{{color:var(--ink-52);font-size:.9375rem;margin-bottom:38px;max-width:68ch}}

.stage{{border:1px solid var(--line);border-radius:14px;background:var(--tile);
  padding:56px 40px;display:grid;place-items:center;color:#fff}}
.stage.tight{{padding:34px 28px}}
.grid2{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:20px}}
.cap{{font-size:.75rem;color:var(--ink-38);margin-top:12px;text-align:center}}

.strip{{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-end}}
.szc{{text-align:center}}
.szbox{{display:grid;place-items:center;min-height:96px}}
.szc span{{display:block;font-size:.6875rem;color:var(--ink-38);margin-top:10px;
  font-variant-numeric:tabular-nums}}
.caps{{display:flex;flex-direction:column;gap:18px}}
.capr{{display:flex;align-items:center;gap:16px}}
.capr span{{font-size:.75rem;color:var(--ink-38);font-variant-numeric:tabular-nums}}

.dont{{border:1px solid var(--line);border-radius:12px;padding:20px;background:var(--tile);
  position:relative;overflow:hidden}}
.dont::after{{content:"";position:absolute;inset:0;pointer-events:none;
  border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,154,154,.16)}}
.dont-demo{{height:60px;display:flex;align-items:center;overflow:hidden;opacity:.85;margin-bottom:16px}}
.dont h4{{font-size:.9375rem;color:#ff9a9a;margin-bottom:6px}}
.dont p{{font-size:.8438rem;color:var(--ink-52);margin:0}}

table{{width:100%;border-collapse:collapse;font-size:.875rem}}
th,td{{text-align:left;padding:13px 14px;border-bottom:1px solid var(--line);vertical-align:top}}
th{{font-size:.6875rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-38);font-weight:600}}
td{{color:var(--ink-72)}}
tbody tr:last-child td{{border-bottom:0}}
.tbl{{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--tile)}}
.sw{{display:inline-block;width:13px;height:13px;border-radius:3px;margin-right:9px;
  vertical-align:-1px}}

.rule{{border:1px solid var(--line);border-radius:12px;padding:22px;background:var(--tile)}}
.rule h4{{font-size:.9375rem;margin-bottom:7px}}
.rule p{{font-size:.8438rem;color:var(--ink-52);margin:0}}
.rule .k{{display:block;font-size:.625rem;letter-spacing:.16em;color:var(--accent);
  font-weight:600;margin-bottom:11px}}

.filelist td:first-child{{color:var(--ink-100)}}
footer{{padding:56px 0 96px;color:var(--ink-38);font-size:.8125rem}}
footer .statement{{font-family:var(--font-display);font-variation-settings:'opsz' 72;
  font-size:1.5rem;color:var(--ink-72);line-height:1.35;max-width:24ch;margin-bottom:30px}}

.navdemo{{border:1px solid var(--line-2);border-radius:999px;padding:12px 22px;
  display:flex;align-items:center;gap:26px;background:rgba(255,255,255,.04);
  backdrop-filter:blur(16px);flex-wrap:wrap}}
.navdemo .lk{{font-size:.8125rem;color:var(--ink-88);font-weight:500}}
.navdemo .cta{{font-size:.8125rem;color:#fff;font-weight:500;border:1px solid var(--line-2);
  border-radius:999px;padding:7px 18px}}

.clearbox{{position:relative;display:inline-block;padding:calc(var(--u));
  outline:1px dashed rgba(195,197,255,.4);outline-offset:0}}
</style>
</head>
<body>
<div class="wrap">

<header class="mast">
  <div class="eyebrow">lptech · hệ nhận diện</div>
  <h1>Logo và bộ nhận diện</h1>
  <p class="lede">Wordmark vẽ riêng, monogram cắt ra từ chính nó, và mười trang quy tắc dùng. Bộ này không dựng lại hệ thiết kế — <code>design.md</code> đã khoá màu, chữ và motion từ 27/07/2026. Đây là lớp còn thiếu: một thứ để đặt lên favicon, avatar Zalo, hợp đồng và góc trái thanh nav.</p>
  <div class="meta">
    <span>Phiên bản 1 · 17/08/2026</span>
    <span>Nguồn: <code>design.md</code> · <code>tokens.css</code></span>
    <span>Khoá: giấy đen · periwinkle · Newsreader + Inter</span>
  </div>
</header>

<!-- 01 · WORDMARK -->
<section>
  <div class="shead"><span class="snum">01</span><h2>Wordmark</h2></div>
  <p class="sub">Dạng chính. Dùng ở nav, chân trang, đầu tài liệu, ảnh chia sẻ. Sáu chữ cái vẽ tay, không phải chữ gõ ra từ font — nghĩa là không ai dựng lại được bằng cách cài cùng một font và gõ lại tên.</p>
  <div class="stage">{wordmark(style="width:min(700px,100%);color:#fff")}</div>
  <p class="cap">Tỷ lệ khoá 4,71 : 1 · cap height 100 đơn vị · tracking 14 đơn vị, có kern tay ở L-P, T-E, E-C, C-H</p>
</section>

<!-- 02 · DỰNG THẾ NÀO -->
<section>
  <div class="shead"><span class="snum">02</span><h2>Vì sao phải vẽ, không gõ</h2></div>
  <p class="sub">Bộ khung lấy từ Newsreader — chính font display của bản <code>/vi</code>. Nhưng Newsreader dựng cho heading 72px. Ở cỡ nav 16px, ba thứ vỡ. Ba thứ đó là toàn bộ lý do bộ chữ này tồn tại.</p>
  <div class="grid2">
    <div class="rule"><span class="k">Sửa 1</span><h4>Tương phản nét hạ còn 1,43 : 1</h4>
      <p>Newsreader ở <code>opsz 72</code> có tương phản khoảng 4 : 1. Ở 16px nét mảnh rơi xuống dưới một pixel, bộ raster làm nó thành xám nhạt và chữ vỡ thành một dãy vạch đứng. Nét ngang ở đây dày 10,2 so với nét đứng 14,6.</p></div>
    <div class="rule"><span class="k">Sửa 2</span><h4>Serif ngắn lại, dày lên</h4>
      <p>Chân serif chìa 6,9 đơn vị và dày 7,8, vùng bracket rút còn 6,5. Serif dài kiểu display biến mất trước tiên khi thu nhỏ — mà serif chính là thứ khiến chữ này khớp với heading hero.</p></div>
    <div class="rule"><span class="k">Chữ ký</span><h4>Eo cao 45,5%</h4>
      <p>Xà ngang của H và cánh giữa của E đặt ở 45,5% cap height thay vì 50%. Đây không phải hiệu chỉnh kỹ thuật — đây là chỗ bộ chữ có giọng riêng. Nó làm chữ đứng cao và nhẹ hơn một serif dựng theo mặc định.</p></div>
  </div>
  <div style="margin-top:22px" class="stage tight">{cap_strip()}</div>
  <p class="cap">Kiểm ở cỡ thật. Sàn dùng trong nav là cap 13px; dưới cap 10px dùng monogram thay vì wordmark.</p>
</section>

<!-- 03 · MONOGRAM -->
<section>
  <div class="shead"><span class="snum">03</span><h2>Monogram</h2></div>
  <p class="sub">L và P chồng nhau, cùng cap height. Chân serif của P chìm vào cánh của L thành một khối liền — đó là chỗ duy nhất trong cả hệ nhận diện có hai chữ dính vào nhau, nên nó là dấu vân tay. Ba phương án đã dựng và so ở cỡ 16–48px trước khi chốt cái này: cạnh nhau đọc được nhưng vô danh; lồng P thu nhỏ đọc thành “Ip”.</p>
  <div class="grid2">
    <div class="stage">{monogram(style="height:150px;color:#fff")}<div class="cap">Trần — dùng khi đã có nền tối</div></div>
    <div class="stage">{tile(style="height:150px")}<div class="cap">Trong ô — favicon, avatar, app icon</div></div>
  </div>
  <div style="margin-top:22px" class="stage tight">{size_strip()}</div>
  <p class="cap">Ô mark ở 16 · 20 · 24 · 32 · 48 · 64 · 96px. Bo góc 28/128 = 21,9% cạnh; dưới 24px hạ xuống 24/128 để góc không nuốt mất chữ.</p>
</section>

<!-- 04 · LOCKUP -->
<section>
  <div class="shead"><span class="snum">04</span><h2>Lối đứng</h2></div>
  <p class="sub">Mark cao 1,52 lần cap height của wordmark, khe giữa hai phần bằng 0,62 cap height. Hai con số này khoá — đây là chỗ duy nhất mark và wordmark được đứng cạnh nhau.</p>
  <div class="stage">{lockup(h=78, color="#fff")}</div>
  <div class="grid2" style="margin-top:20px">
    <div class="stage" style="background:#fff;color:#000;border-color:rgba(0,0,0,.12)">{lockup(h=54, color="#000")}<div class="cap" style="color:#666">Trên nền sáng — cùng một file, đổi <code style="color:#4a4ecf;background:rgba(74,78,207,.08)">currentColor</code></div></div>
    <div class="stage" style="background:#c3c5ff;color:#000;border-color:rgba(0,0,0,.12)">{lockup(h=54, color="#000")}<div class="cap" style="color:#3a3a55">Trên accent — chỉ dùng cho ảnh chia sẻ, không dùng trên site</div></div>
  </div>
  <p class="cap">Ô mark là knockout: chữ là lỗ thủng, nền trang xuyên qua. Một file chạy trên mọi nền, không cần bản đảo màu.</p>
</section>

<!-- 05 · KHOẢNG THỞ -->
<section>
  <div class="shead"><span class="snum">05</span><h2>Khoảng thở và cỡ tối thiểu</h2></div>
  <p class="sub">Khoảng thở tính bằng chiều rộng chữ L của chính wordmark. Không phải một con số pixel cố định — quy tắc theo tỷ lệ thì đúng ở mọi cỡ.</p>
  <div class="tbl">
    <table>
      <thead><tr><th>Dạng</th><th>Khoảng thở tối thiểu</th><th>Cỡ tối thiểu</th><th>Dùng ở đâu</th></tr></thead>
      <tbody>
        <tr><td>Wordmark</td><td>1 × chiều rộng chữ L, cả bốn phía</td><td>cap 13px (in: 4mm)</td><td>Nav, chân trang, đầu tài liệu, ảnh chia sẻ</td></tr>
        <tr><td>Monogram trần</td><td>0,5 × chiều rộng chữ L</td><td>cap 12px</td><td>Chỗ hẹp đã có nền tối</td></tr>
        <tr><td>Ô mark</td><td>0,25 × cạnh ô</td><td>16px</td><td>Favicon, avatar Zalo và Facebook, app icon</td></tr>
        <tr><td>Lối đứng</td><td>1 × chiều rộng chữ L</td><td>cao 40px</td><td>Hợp đồng, báo giá, hồ sơ năng lực</td></tr>
      </tbody>
    </table>
  </div>
</section>

<!-- 06 · KHÔNG ĐƯỢC LÀM -->
<section>
  <div class="shead"><span class="snum">06</span><h2>Sáu điều không được làm</h2></div>
  <p class="sub">Mỗi điều dưới đây tương ứng một luật đã có trong <code>design.md</code>. Không phải khẩu vị — phá một cái là phá luật của cả hệ.</p>
  <div class="grid2">{dont_grid()}</div>
</section>

<!-- 07 · CÁCH VIẾT TÊN -->
<section>
  <div class="shead"><span class="snum">07</span><h2>Viết tên thế nào</h2></div>
  <p class="sub">Logo viết hoa. Chữ chạy trong câu viết thường. Hai thứ khác nhau và không được trộn.</p>
  <div class="tbl">
    <table>
      <thead><tr><th style="width:22%">Chỗ dùng</th><th style="width:20%">Viết</th><th>Vì sao</th></tr></thead>
      <tbody>
        <tr><td>Logo, ô mark, ảnh chia sẻ</td><td><code>LPTECH</code></td><td>Hình vẽ, không phải chữ. Viết hoa cho khối chữ đủ nặng đứng cạnh heading serif của hero.</td></tr>
        <tr><td>Chữ chạy trong câu</td><td><code>lptech</code></td><td>Đang là <code>site.name</code> trong <code>vi.json</code> và <code>SITE_NAME</code> trong <code>lib/seo.ts</code>. “Vì sao chọn LPTECH” đọc như đang hét.</td></tr>
        <tr><td>Thẻ <code>&lt;title&gt;</code>, hồ sơ pháp lý</td><td><code>lptech</code></td><td>Cùng chuỗi với nội dung — không tạo hai cách viết cho công cụ tìm kiếm.</td></tr>
        <tr><td>Không bao giờ</td><td><code>LP Tech</code> · <code>LPtech</code> · <code>Lptech</code></td><td>Ba cách viết là ba thương hiệu.</td></tr>
      </tbody>
    </table>
  </div>
  <p class="sub" style="margin-top:20px;margin-bottom:0">Chú ý một chỗ lệch có chủ ý: wordmark viết hoa giãn chữ, mà tagline trong hero cũng viết hoa giãn <code>0.2em</code>. Hai thứ đứng gần nhau sẽ đụng. Cách tách: wordmark là serif có chân và giãn 14/100 = <b style="color:var(--ink-88);font-weight:500">0,14em</b>; tagline là Inter không chân và giãn <b style="color:var(--ink-88);font-weight:500">0,20em</b>, cỡ nhỏ hơn, màu <code>--ink-52</code>. Đừng kéo hai con số này lại gần nhau.</p>
</section>

<!-- 08 · MÀU -->
<section>
  <div class="shead"><span class="snum">08</span><h2>Màu</h2></div>
  <p class="sub">Không có màu mới. Bảng này lấy nguyên từ <code>tokens.css</code> — chép lại ở đây để ai cầm bộ nhận diện mà không mở repo vẫn dùng đúng.</p>
  <div class="tbl">
    <table>
      <thead><tr><th style="width:32%">Token</th><th style="width:24%">Giá trị</th><th>Dùng vào đâu</th></tr></thead>
      <tbody>{color_rows()}</tbody>
    </table>
  </div>
  <p class="sub" style="margin-top:20px;margin-bottom:0"><b style="color:var(--ink-88);font-weight:500">Logo luôn một màu đặc.</b> Trắng trên đen là dạng chính. Đen trên trắng cho bản in và hoá đơn. Không có dạng thứ ba.</p>
</section>

<!-- 09 · CHỮ -->
<section>
  <div class="shead"><span class="snum">09</span><h2>Chữ</h2></div>
  <p class="sub">Hai vai trò, không thêm font thứ ba — luật <code>design.md</code> §3. Wordmark không tính là font thứ ba vì nó là hình vẽ, không nạp xuống trình duyệt.</p>
  <div class="grid2">
    <div class="stage" style="place-items:start;padding:32px">
      <div style="font-family:var(--font-display);font-variation-settings:'opsz' 72;font-size:2.3rem;line-height:1.18;padding-block-start:.1em;color:#fff">Ngoài đường phố, những chiếc ô tô cũ kỹ vẫn lặng lẽ chờ đợi</div>
      <div class="cap" style="text-align:left;margin-top:16px">Newsreader <code>opsz 72</code> · display · <code>/vi</code><br>Instrument Serif cho <code>/en</code> — không có <code>vi_Latn</code></div>
    </div>
    <div class="stage" style="place-items:start;padding:32px">
      <div style="font-size:1.0625rem;color:var(--ink-88);font-weight:300">Nhân viên kho không phải nhập lại số liệu hai lần.</div>
      <div style="font-size:1.0625rem;color:var(--ink-88);font-weight:500;margin-top:10px">Nhân viên kho không phải nhập lại số liệu hai lần.</div>
      <div style="font-size:.6875rem;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-52);font-weight:500;margin-top:22px">Công ty phát triển phần mềm · Việt Nam</div>
      <div class="cap" style="text-align:left;margin-top:16px">Inter 300 / 500 · body<br>Tagline: Inter 500 viết hoa, giãn <code>0.2em</code></div>
    </div>
  </div>
</section>

<!-- 10 · ỨNG DỤNG -->
<section>
  <div class="shead"><span class="snum">10</span><h2>Đặt vào đâu</h2></div>
  <p class="sub">Bốn chỗ đầu tiên. Thanh nav là chỗ đang sai — nó đang mang một dấu hoa thị tám tia mặc định của thư viện icon.</p>

  <h4 style="margin-bottom:14px;color:var(--ink-72)">Thanh nav — trước và sau</h4>
  <div class="stage tight" style="place-items:stretch;gap:18px">
    <div class="navdemo" style="opacity:.55">
      <span style="display:flex;align-items:center;gap:8px;color:#fff;font-weight:600;font-size:1.05rem;letter-spacing:-.02em">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" style="width:22px;height:22px"><path d="M3 12h18M12 3v18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>lptech</span>
      <span class="lk">Dịch vụ</span><span class="lk">Dự án</span><span class="lk">Quy trình</span>
      <span style="flex:1"></span><span class="lk">Liên hệ</span><span class="cta">Nhận báo giá</span>
    </div>
    <div class="navdemo">
      {wordmark(style="height:15px;color:#fff")}
      <span class="lk">Dịch vụ</span><span class="lk">Dự án</span><span class="lk">Quy trình</span>
      <span style="flex:1"></span><span class="lk">Liên hệ</span><span class="cta">Nhận báo giá</span>
    </div>
  </div>
  <p class="cap">Trên: hiện tại — <code>site-nav.tsx</code> L28–38. Dưới: wordmark ở cap 15px. Cấu trúc nav không đổi, chỉ thay đúng ô logo — nav N5 vẫn là ràng buộc đã khoá.</p>

  <h4 style="margin:34px 0 14px;color:var(--ink-72)">Favicon và avatar</h4>
  <div class="stage tight">{size_strip()}</div>

  <h4 style="margin:34px 0 14px;color:var(--ink-72)">Ảnh chia sẻ — 1200 × 630</h4>
  <div class="stage tight" style="padding:20px">
    <img src="data:image/png;base64,{OG_B64}" alt="Ảnh chia sẻ lptech" style="width:100%;max-width:760px;display:block;border-radius:8px;border:1px solid var(--line)">
  </div>
  <p class="cap">Wordmark · heading Newsreader đổ gradient <code>--title-fill</code> · tagline Inter viết hoa. Đây là chỗ duy nhất ngoài hero được dùng gradient chữ.</p>
</section>

<!-- 11 · FILE -->
<section>
  <div class="shead"><span class="snum">11</span><h2>File giao</h2></div>
  <p class="sub">SVG dùng <code>currentColor</code> — đặt màu bằng CSS, không sửa file. Bộ raster chỉ để nộp cho những chỗ không nhận SVG.</p>
  <div class="tbl filelist">
    <table>
      <thead><tr><th style="width:34%">File</th><th style="width:26%">Nằm ở</th><th>Dùng khi nào</th></tr></thead>
      <tbody>
        <tr><td><code>lptech-wordmark.svg</code></td><td><code>brand/</code></td><td>Nav, tài liệu, chân trang</td></tr>
        <tr><td><code>lptech-monogram.svg</code></td><td><code>brand/</code></td><td>Monogram trần, không ô</td></tr>
        <tr><td><code>lptech-mark.svg</code></td><td><code>brand/</code></td><td>Ô knockout — chạy trên mọi nền</td></tr>
        <tr><td><code>lptech-mark-tile.svg</code></td><td><code>brand/</code></td><td>Ô đặc đen, chữ trắng</td></tr>
        <tr><td><code>lptech-lockup.svg</code></td><td><code>brand/</code></td><td>Mark + wordmark nằm ngang</td></tr>
        <tr><td><code>icon.svg</code></td><td><code>next-app/src/app/</code></td><td>Favicon vector — Next.js tự gắn thẻ</td></tr>
        <tr><td><code>favicon.ico</code></td><td><code>next-app/src/app/</code></td><td>16 · 32 · 48px cho trình duyệt cũ</td></tr>
        <tr><td><code>apple-icon.png</code></td><td><code>next-app/src/app/</code></td><td>180px — màn hình chính iOS</td></tr>
        <tr><td><code>icon-192 / 512.png</code></td><td><code>next-app/public/brand/</code></td><td>Android, PWA manifest</td></tr>
        <tr><td><code>og-image.png</code></td><td><code>next-app/public/brand/</code></td><td>Ảnh chia sẻ Facebook, Zalo, LinkedIn</td></tr>
        <tr><td><code>glyphs.py</code></td><td><code>brand/src/</code></td><td>Mã dựng chữ. Sửa ở đây rồi sinh lại, đừng sửa tay file SVG</td></tr>
      </tbody>
    </table>
  </div>
</section>

<footer class="wrap">
  <div class="statement">Bắt đầu bằng một cuộc trò chuyện, không phải một bản báo giá.</div>
  <p style="max-width:62ch">Bộ nhận diện này nằm dưới <code>design.md</code>, không đứng ngang nó. Chỗ nào mâu thuẫn thì <code>design.md</code> đúng. Chữ được dựng bằng mã trong <code>brand/src/glyphs.py</code> — muốn sửa nét, sửa tham số <code>STEM</code>, <code>THIN</code>, <code>SL</code>, <code>ST</code>, <code>WAIST</code> rồi chạy lại, đừng nắn tay từng đường cong trong file SVG.</p>
  <p style="margin-top:22px;color:var(--ink-38)">lptech · tài liệu nội bộ · 17/08/2026</p>
</footer>

</div>
</body>
</html>
"""

open("BRAND.html", "w", encoding="utf-8").write(HTML)
print("BRAND.html", len(HTML))
