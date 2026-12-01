# Hệ thiết kế — Website lptech

**Phiên bản:** 3.0 · 21/11/2026 (viết lại §4 theo nội dung v2 trong `NOI-DUNG.md`; hero, nav, màu, chữ, motion giữ nguyên bản 2.1)
**Trạng thái: CHỐT MỘT PHẦN** — chỉ **hero và navbar** là ràng buộc. Phần dưới fold là đề xuất, chưa chốt.
**Token:** [tokens.css](./tokens.css)
**Ràng buộc kỹ thuật:** [KIEN-TRUC-HE-THONG.md](./KIEN-TRUC-HE-THONG.md)

> Nguồn sự thật cho phần nhìn. Mọi màu và mọi `font-family` gọi qua token trong `tokens.css`. Thiếu giá trị nào thì thêm token mới, đừng viết thẳng vào component.

## Phạm vi khoá — cập nhật 28/07/2026

| Mục | Phần | Trạng thái |
|---|---|---|
| 1 · 2 · 6bis | DNA gốc, bảng màu, nền Prism + scrim | **ĐÃ CHỐT** — ràng buộc |
| 3 · 5 | Chữ, motion | **ĐÃ CHỐT** — token nền tảng, phần dưới fold cũng dùng chung |
| 7 · 9 | Component, form, sàn responsive | **ĐÃ CHỐT** |
| **4** | **Bố cục dưới fold** — khối "tài sản", lưới dịch vụ, quy trình, bảng giá hai tầng, trang bảo hành – bàn giao, dự án, footer có pháp nhân | **ĐỀ XUẤT, CHƯA CHỐT** |

Hero và navbar là ràng buộc: không thay bằng "phương án tốt hơn", thấy vấn đề thì nêu ra và chờ quyết định.

Phần dưới fold ở §4 là **một phương án để phản hồi, không phải luật** — sửa hoặc thay thoải mái. Hai điều duy nhất nó phải giữ: dùng chung bộ token trong `tokens.css`, và không tạo vệt sáng thứ hai ngoài hero.

---

## 1. Độ trung thành với DNA gốc

Hệ này bám sát bản spec bạn đưa. **Giữ nguyên:** nền `#000000` · hero `100svh` · navbar `.liquid-glass` với viền gradient mask · heading gradient `background-clip: text` từ trắng xuống trắng/70 · tagline viết hoa `letter-spacing: 0.2em` · motion trượt lên kèm mờ dần với easing `cubic-bezier(0.16, 1, 0.3, 1)` và các mốc trễ 100/400/800ms · CTA biến hình nút → form với placeholder gõ từng ký tự 60ms, đổi sang icon check rồi tự về sau 4 giây · link "Xem video giới thiệu" · bôi đen chữ nền trắng chữ đen.

Chỉ hai thứ phải đổi, cả hai đều có nguyên nhân cứng.

### 1.1 Font display gán theo locale

Instrument Serif **không có glyph tiếng Việt**. Metadata Google Fonts cho thấy font chỉ có subset `latin` và `latin-ext`; danh sách ngôn ngữ không có `vi_Latn`; dải U+1EA0–U+1EF9 (ế ộ ữ ằ ợ ẩ) không tồn tại. Heading tiếng Việt sẽ rơi về serif hệ thống.

Cách giải là gán font theo ngôn ngữ, không phải thay font toàn site:

```css
:root      { --font-display: "Instrument Serif", ui-serif, Georgia, serif; }
html:lang(vi) { --font-display: "Newsreader", ui-serif, Georgia, serif; }
```

Bản `/en` dùng **Instrument Serif đúng 100%**. Bản `/vi` dùng **Newsreader** — có subset `vietnamese` đầy đủ, có trục optical-size (đẩy lên `opsz 72` cho heading), cùng họ display serif tương phản vừa, gần Instrument Serif hơn Playfair nhiều.

Nếu sau này bạn muốn 100% cả hai bản: Instrument Serif là OFL, mã nguồn ở `github.com/Instrument/instrument-serif`. Thêm bộ dấu tiếng Việt là việc làm font thật — vài ngày cho người biết việc, không phải buổi tối rảnh.

### 1.2 Hero `100svh`, trang cuộn tiếp

Spec gốc là trang teaser một màn hình. Với website công ty thì hero giữ nguyên đúng một màn hình, nhưng **nội dung chạy tiếp bên dưới**. Một trang dừng ở fold có khoảng 30 từ để Google đọc — mục tiêu số một của dự án là xếp hạng cho từ khóa thương mại.

Dùng `100svh` thay `100vh`: trên iOS Safari, `100vh` tính cả thanh địa chỉ nên hero bị tràn và CTA bị đẩy khỏi màn hình.

> Trước đây tôi có nói gradient trên heading làm mờ dấu tiếng Việt. **Điều đó sai** — gradient chạy từ trắng đặc ở trên xuống, mà dấu nằm phía trên, nên dấu nhận đúng phần sáng nhất. Gradient được giữ nguyên.

---

## 2. Bảng màu — nguồn gốc từ nền "Midnight Mist"

> **Cập nhật 28/07/2026:** lớp sương mô tả trong mục này **đã được thay bằng Prism (WebGL) + scrim** — xem §6bis và ADR-15. Mục này giữ lại vì nó là **nguồn gốc của toàn bộ bảng ink và accent**, và các kết luận màu vẫn còn hiệu lực. Chỉ có cơ sở tính đổi: từ composite sương `#474F7A` sang "pixel Prism sáng nhất dưới scrim". Đọc §6bis để biết ngưỡng hiện hành.

Nền hero là ba lớp radial neo ở đáy giữa, chồng lên nền `#000000`:

```css
background-image:
  radial-gradient(circle at 50% 100%, rgba(70, 85, 110, 0.5)   0%, transparent 60%),
  radial-gradient(circle at 50% 100%, rgba(99, 102, 241, 0.4)  0%, transparent 70%),
  radial-gradient(circle at 50% 100%, rgba(181, 184, 208, 0.3) 0%, transparent 80%);
```

**Thứ tự ba lớp là bắt buộc** — giá trị đầu nằm trên cùng, đảo thứ tự là ra màu khác.

Composite ở tâm đáy cho ra **`#474F7A`**. Đây là con số quyết định toàn bộ bảng màu, vì hero có CTA và link video nằm đúng vùng sáng nhất đó. Mọi giá trị dưới đây đã kiểm trên **cả hai** nền: `#000000` (đỉnh hero, dưới fold) và `#474F7A` (đáy hero).

### Hai thứ vỡ khi lắp nền này, đã sửa

**Accent không dùng được indigo gốc.** `#6366F1` chỉ đạt 1,75:1 trên vùng sáng — không đọc được. Nâng lên periwinkle `#C3C5FF`: 12,75:1 trên đen, 4,76:1 trên sương, đạt AA cả hai. Indigo gốc giữ lại làm `--accent-core`, **chỉ trang trí, không bao giờ là chữ**.

**Hairline trắng 10% biến mất.** Trong vùng sương nó tụt còn 1,30:1. Spec gốc để CTA `border: rgba(255,255,255,0.1)` — mà nút đó nằm ngay đáy hero. Tách làm hai mức: `--line-hero` 18% dùng trong vùng sương, `--line-flat` 9% dùng dưới fold trên nền đen phẳng.

### Bảng ink, ám lạnh theo sương

| Token | Giá trị | Trên `#000` | Trên `#474F7A` |
|---|---|---|---|
| `--ink-100` | `#ffffff` | 21,00 | 7,83 |
| `--ink-88` | `#e8eaf6` | 17,53 | 6,54 |
| `--ink-72` | `#c9cce0` | 13,20 | 4,92 |
| `--ink-52` | `#9ba0bc` | 8,15 | 3,04 |
| `--ink-38` | `#6e7490` | 4,56 | **1,70** |

**Hai luật vùng:**

- Trong hero, mức chữ phụ thấp nhất là `--ink-72`. `--ink-52` chỉ đạt AA-large.
- `--ink-38` **tuyệt đối không đặt lên sương**. Nó chỉ dành cho meta nhỏ dưới fold, nơi nền là đen phẳng.

### Một cảnh báo, không phải phản đối

Gradient indigo-tím sau chữ là thẩm mỹ bị nhận diện là "AI tạo ra" nhanh nhất. Bản này là phiên bản tốt của mô-típ đó — neo ở đáy, bão hòa thấp, trên nền đen thật — nên nó đọc ra như Vercel/Linear chứ không phải hero tím 2022. Giữ được điều đó nhờ **một quy tắc duy nhất: cả trang chỉ có đúng một vệt sáng, ở đúng một chỗ.** Thêm gradient thứ hai ở section khác là rơi ngay sang phía kia.

Vì thế sương **chỉ nằm trong hero**. Từ fold trở xuống là đen phẳng.

---

## 3. Chữ

**Display:** Instrument Serif (`/en`) · Newsreader (`/vi`), weight 400–500, roman.
**Body:** Inter 300/400/500/600.
Hai vai trò, không thêm font thứ ba.

### Ba luật cho tiếng Việt

1. **`line-height` heading không dưới 1,18.** Spec gốc để `1.1`. Với tiếng Anh thì ổn; với ế, ộ, ữ, ằ — hai dấu chồng lên nhau vượt cap height — thì bị cắt hoặc chạm dòng trên. Đây là con số duy nhất trong spec tôi phải đổi ngoài font.
2. **Thêm `padding-block-start: 0.1em`** trên heading dùng `background-clip: text`. Hộp gradient phải bao được cả phần dấu vượt lên.
3. **Không `overflow: hidden`** trên khối chứa heading. Dùng `overflow: clip` nếu buộc phải cắt.

Câu kiểm chuẩn, có đủ dấu khó: *"Ngoài đường phố, những chiếc ô tô cũ kỹ vẫn lặng lẽ chờ đợi — hễ trời đổ mưa là ướt sũng."*

**Câu tiếng Việt dài hơn tiếng Anh 15–25%.** Heading vừa khít ở bản EN sẽ xuống ba dòng ở bản VI. Kiểm cả hai locale trước khi chốt mọi thay đổi typography.

---

## 4. Bố cục

> **Mục này chưa chốt.** Hero và nav là ràng buộc; phần dưới fold là đề xuất — xem bảng phạm vi ở đầu file.

**Hero — ĐÃ CHỐT:** `100svh`, căn giữa, nền Prism + scrim (§6bis), navbar pill nổi bên trên.
**Nav (N5) — ĐÃ CHỐT:** logo + 3 link (ẩn dưới 768px) + 2 hành động. `.liquid-glass` với `::before` viền gradient mask theo đúng spec.

**Dưới fold — đề xuất hiện tại**:

| Phần | Archetype | Ghi chú |
|---|---|---|
| Tiêu đề section | S2 Hanging — nổi trong khoảng trống, không kẻ | Dùng gradient serif `--title-fill` để khớp hero |
| **Khối "tài sản"** (mới, §4.1) | Hai cột chữ, không thẻ, không icon | Trái: "Xây" (Setup). Phải: "Giữ và phát triển" (vận hành). Cột phải chờ 2.7; chưa có thì khối chỉ còn một cột |
| Dịch vụ | F1 Bento — bốn ô lệch trục, web app custom chiếm 2×2 | Bốn ô đều nhau khiến dịch vụ vài trăm triệu đứng cạnh dịch vụ vài triệu và trông vô lý |
| **Vì sao chọn lptech** (mới ghi vào bảng, §4.1) | Danh sách hai cột, ngăn bằng hairline `--line-flat`, không thẻ | Mỗi mục một nỗi lo và một câu trả lời. Các mục nặng ngang nhau nên không dùng bento |
| Quy trình | F4 Step sequence — số nằm trong dòng tiêu đề | Không dùng nhãn số riêng: nhiều eyebrow là dấu hiệu template. Bước cuối là "sau bàn giao" (chờ 2.7, 2.8) |
| Khoảng giá | F3 Tabular spec sheet, `tabular-nums` — **hai bảng: Setup và vận hành hằng tháng** (§4.2) | Ô số để trống có nhãn cho tới khi có giá thật. Bảng vận hành chỉ hiện khi 2.7 = có |
| **Bảo hành – bàn giao** (trang mới, §4.3) | F3 Tabular spec sheet một bảng, thêm ba dòng chữ về bảo hành | Chờ 2.8 |
| **Dự án** (§4.4) | Danh sách theo hàng, mỗi hàng một dự án | Tối đa 3 hàng cho tới khi có thêm. Chờ 2.5 |
| **CTA cuối** (§4.5) | Một dòng đóng trang với số điện thoại, Zalo, email | Chờ 2.2 |
| Footer | Ft5 Statement — một câu đóng trang, **kèm một dòng pháp nhân** (§4.5) | Không dùng bốn cột link kèm hàng icon mạng xã hội. Dòng pháp nhân chờ 2.3 |

Cách nó khớp hero: mượn viền gradient `mask-composite` của nav pill nhưng **bỏ `backdrop-filter`** — ngôn ngữ viền đi xuống, không phải kính lan ra. Chỉ ô web app custom dùng.

**Hai luật dưới fold không được phá dù đổi bố cục:** nền đen phẳng, không có vệt sáng thứ hai ngoài hero · không fade-up theo scroll, trang phải đứng yên sau khi tải.

> Bản xem thử trực quan chưa được cập nhật theo bản 3.0. Các khối mới ở §4.1–4.5 hiện chỉ có đặc tả.

### 4.1 Thứ tự section trên `/vi` (đề xuất)

```
Hero                      đã chốt
Khối "tài sản"            mới
Dịch vụ (bento)
Vì sao chọn lptech
Quy trình
Dự án                     chỉ khi có 2.5
CTA cuối                  mới
Footer
```

**Khối "tài sản".** Tiêu đề S2 nổi trong khoảng trống, bên dưới là hai cột chữ, mỗi cột dưới 80 ký tự một dòng. Cột trái "Xây", cột phải "Giữ và phát triển". Không icon, không thẻ, không đánh số: đây là hai tầng dịch vụ, không phải hai bước nối tiếp. Chưa có 2.7 thì bỏ cột phải, cột trái căn trái và không quá 60 ký tự một dòng.

**Vì sao chọn lptech.** Sáu mục (năm mục đã xong, mục thứ sáu về sở hữu và bàn giao chờ 2.8). Hai cột từ 768px trở lên, một cột bên dưới. Mỗi mục là một dòng nỗi lo bằng serif display và một đến hai câu trả lời bằng Inter. Ngăn giữa các hàng bằng `--line-flat`. Không dùng thẻ bo góc: sáu mục nặng ngang nhau, chia thẻ chỉ thêm khung mà không thêm thông tin.

### 4.2 Bảng giá hai tầng

Hai bảng dùng chung một lưới cột và `tabular-nums`:

| Bảng | Cột |
|---|---|
| Setup (một lần) | Dịch vụ · Khoảng giá · Cái gì đẩy giá lên |
| Vận hành hằng tháng (chỉ hiện khi 2.7 = có) | Gói · Làm gì · Khoảng phí mỗi tháng |

Dưới 768px mỗi hàng đổi thành một khối xếp dọc, nhãn trên giá trị dưới, thay vì cuộn ngang. Bản xem thử để ô trống có nhãn. Trang thật không lên cho tới khi có 2.1.

### 4.3 Trang bảo hành – bàn giao (`/vi/bao-hanh-ban-giao`)

Một bảng ba cột: **Hạng mục · Ai giữ · Bàn giao khi nào**. Các hàng lấy từ bảng ở mục 2.8 của `NOI-DUNG.md` (giao diện, nội dung, mã nguồn, tên miền, hosting). Dưới bảng là ba đoạn ngắn với tiêu đề viết thường: thời hạn bảo hành, lỗi nào sửa miễn phí, ngoài phạm vi. Cùng luật ô trống có nhãn; chưa có 2.8 thì trang không lên.

### 4.4 Dự án

Danh sách theo hàng. Mỗi hàng ghi tên khách (hoặc mô tả có bối cảnh), loại dịch vụ, và một con số kết quả thật. Bấm vào mở trang chi tiết theo thứ tự bài toán, việc đã làm, kết quả, ảnh giao diện. Không lưới ảnh, không logo khách, và tối đa ba hàng cho tới khi có thêm dự án. Hàng nào chưa có con số kết quả thật thì không xuất hiện.

### 4.5 CTA cuối và footer

**CTA cuối** không lặp lại form morph của hero. Người đọc tới cuối trang đã quyết, nên khối này chỉ có một nút chính `.liquid-glass` dẫn tới `/bao-gia` và hai liên kết chữ: số điện thoại, Zalo. Chờ 2.2.

**Footer** giữ Ft5 (một câu đóng trang) và thêm một dòng pháp nhân: tên công ty đầy đủ trên giấy phép, mã số thuế, địa chỉ đăng ký, màu `--ink-52` trên đen phẳng. Dòng này xuất hiện ở chân mọi trang. Chưa có 2.3 thì không render dòng này (khác bản xem thử, nơi ô trống có nhãn).

### 4.6 Tham khảo ximitech.vn

**Nguồn và giới hạn.** Tôi đọc dạng văn bản trang chủ, trang chi phí và trang dự án của ximitech.vn ngày 21/11/2026. Tôi chưa xem được giao diện hiển thị (khoảng cách, lưới, ảnh, màu thật), nên bản này chưa mượn gì về mặt hình ảnh. Phần bạn thích ở ximitech.vn là phần nào thì gửi ảnh chụp, tôi sẽ khớp tiếp.

| Mượn | Dùng ở |
|---|---|
| Kết trang bằng liên hệ trực tiếp (gọi, email) và pháp nhân đầy đủ | §4.5 |
| Mô hình hai tầng trên trang giá | §4.2 |
| Một trang riêng về bảo hành và bàn giao | §4.3 |
| Danh sách dự án theo hàng, mỗi dự án một trang chi tiết có bài toán, phạm vi, kết quả | §4.4 |

| Không mượn | Lý do |
|---|---|
| Màn hình tải có phần trăm ("0% Đang tải trang…") | Chặn nội dung trước khi hiện, trái mục tiêu LCP |
| Mục logo "thương hiệu hàng đầu" và dải con số khách hàng | lptech chưa có khách để ghi; §8 cấm số bịa. Bài GenK ngày 23/07/2026 nói website XimiTech có mục logo này và cộng đồng mạng đặt câu hỏi về quan hệ hợp tác; chưa có xác nhận hay phủ nhận từ các doanh nghiệp được nêu. Bản văn bản trang chủ tôi đọc hôm nay không hiện mục này |
| Màu nhấn cyan `#00d4ff` (theme-color của họ) | Phá luật một vệt sáng và bảng accent periwinkle `#C3C5FF` |
| Lưới 44 dự án | lptech chỉ có tối đa 3 |

Hero và navbar không đổi. Nếu ximitech.vn có phần hero hoặc nav bạn muốn mang sang, nêu ra và chờ quyết định, đúng luật ở đầu file.

---

## 5. Motion

Đúng theo spec: navbar `y: -20 → 0` · tagline `y: 10 → 0` trễ 100ms · heading `y: 20 → 0` trong 1000ms · CTA trễ 400ms · link video trễ 800ms. Easing `cubic-bezier(0.16, 1, 0.3, 1)` cho tất cả. Nút ↔ form đổi bằng `scale 0.95 → 1` trong 200ms.

**Chỉ chạy một lần khi tải.** Không fade-up theo scroll ở các section dưới — trang phải đứng yên sau khi vào.

**Một ngoại lệ, chốt 28/07/2026: nav đổi dạng theo scroll.** Vào trang là thanh ngang hết bề rộng, trong suốt; cuộn quá 80px thì co thành pill liquid glass dính đầu màn hình. Đây không phải vi phạm luật trên: luật đó nhắm vào hiệu ứng trang trí làm nội dung nhảy khi người ta đang đọc, còn nav là chỉ báo điều hướng và nó không làm xê dịch dòng chữ nào. Ngoại lệ chỉ áp cho nav — section vẫn không được có animation theo scroll.

Nav dùng `position: fixed`, **không phải `sticky`**, và phải nằm ngoài khối hero. Lý do cứng: khối hero có `overflow: hidden` để cắt lớp Prism, mà `sticky` chết dưới bất kỳ ancestor nào có overflow ẩn. Đưa nav trở vào trong hero là hỏng, và hỏng im lặng.

**Pill thu gọn dùng bộ token riêng `--glass-*-nav`, không dùng `--glass-fill-pill`.** Nó phải đọc được trên *cả hai* nền: Prism trong hero và đen phẳng dưới fold. Nền đen phẳng là ca khó — kính mờ không có gì phía sau để làm sáng. Ba khác biệt, mỗi cái chữa một triệu chứng:

| Token | Giá trị | Chữa gì |
|---|---|---|
| `--glass-fill-nav` | 7% trắng | Ở 4% pill tan vào nền đen |
| `--glass-edge-nav` | viền liên tục 12% | Viền gradient của `.liquid-glass` sáng ở mép trên/dưới nhưng **bằng 0 ở khoảng giữa 40–60%** — mà trên hình pill khoảng giữa chính là hai cạnh trái phải. Một mình nó làm pill đứt ở hai bên |
| `--glass-blur-nav` | 24px | Ở 16px chữ của section cuộn qua phía sau còn hiện thành vệt xám, đọc nav bị rối |

Khi chuyển dạng, trạng thái mở phải khai **đủ ba lớp shadow trong suốt** chứ không dùng `box-shadow: none` — danh sách shadow chỉ nội suy mượt khi hai đầu cùng số lớp.

`prefers-reduced-motion: reduce` rút mọi thời lượng về ~1ms, bỏ trượt, và placeholder hiện thẳng thay vì gõ từng ký tự.

Vòng focus xuất hiện tức thì, không bao giờ transition — người dùng bàn phím không có chỉ báo trong 200ms đầu là lỗi.

---

## 6bis. Nền hero là Prism (WebGL) — chốt 28/07/2026

**Lớp sương Midnight Mist ở mục 2 đã bỏ hẳn.** Nền hero giờ là một lớp shader (`ogl`) phủ toàn khung, kèm một màn tối phía trên. Xếp lớp bắt buộc:

```
z-0   .prism-layer     Prism (WebGL), nạp sau khi trang vẽ xong
z-1   .hero-scrim      màn tối — KHÔNG được gỡ, xem bên dưới
z-10  nav + hero       nội dung
```

### Vì sao scrim là bắt buộc

Sương không chỉ là trang trí, nó đang gánh vai trò scrim — mục 6 đã nói đúng điều này khi bàn về video nền. Bỏ sương mà không thay gì thì chữ nằm thẳng trên Prism, mà Prism là **trường màu động, đổi theo từng pixel và từng frame**. Không còn nền cố định nào để bảo đảm tương phản; chữ sẽ trôi giữa đạt và không đạt AA tùy khoảnh khắc, và không có cách nào kiểm bằng ảnh tĩnh.

### Scrim phải PHẲNG, không được là gradient

Bản đầu dùng radial gradient (đậm ở tâm, nhạt ở rìa) để Prism còn hiện ở mép. **Sai.** Một lớp che có chỗ đậm chỗ nhạt thì mắt đọc ra nó như một vật thể — kết quả là một vệt tối hình elip lơ lửng giữa màn hình, trông như lỗi render. Đổi sang phẳng đều ngày 28/07/2026: che đều thì không còn hình dạng nào để thấy, nó chỉ làm Prism trầm xuống.

```css
--scrim-hero: rgba(0, 0, 0, 0.58);   /* phẳng, không gradient */
```

Ngưỡng, tính theo trường hợp xấu nhất — giả định pixel Prism sáng nhất là trắng:

| `--scrim-hero` | Nền tệ nhất | Chữ trắng | `--ink-88` | `--ink-72` |
|---|---|---|---|---|
| 0.66 | `#575757` | 6,7:1 | 5,8:1 | 4,5:1 |
| 0.58 | `#6B6B6B` | 5,3:1 | 4,5:1 | 3,7:1 ✗ |
| 0.54 | `#757575` | 4,6:1 | 3,9:1 ✗ | 3,2:1 ✗ |
| **0.45 (đang dùng)** | `#8C8C8C` | **3,4:1** | 2,8:1 | 2,3:1 |

### Bóng đổ ôm chữ — và chỗ nó hụt chuẩn

Ở mức 0.45, scrim một mình **không đủ**. Phần còn lại do bóng đổ gánh: `.text-halo` cho chữ thường, `.title-halo` cho heading.

Heading dùng `background-clip: text` nên `text-shadow` **không ăn** — bóng bị lớp nền đã cắt che mất. Phải dùng `filter: drop-shadow()`, nó lấy theo alpha của kết quả đã render nên ôm đúng hình chữ.

Đối chiếu với WCAG, phải nói thẳng:

| Phần tử | Cỡ | Ngưỡng đòi hỏi | Đạt được | |
|---|---|---|---|---|
| Heading | 64px | 3:1 (chữ lớn) | 3,4:1 | ✓ đạt |
| Tagline, nav, link | 10–14px | 4,5:1 (chữ nhỏ) | 3,4:1 | ✗ **hụt** |

**WCAG không tính bóng đổ** — công thức giả định nền đặc một màu. Nên chữ nhỏ trong hero đang dưới ngưỡng chính thức, và bóng đổ là thứ bù lại trên thực tế chứ không phải trên giấy tờ. Đây là đánh đổi có chủ ý để Prism hiện rõ, không phải sơ suất.

Muốn không còn khoảng hụt nào: đưa `--scrim-hero` về **0.54** và giữ mọi chữ nhỏ ở trắng đặc. Prism sẽ trầm hơn.

Mọi chữ nhỏ trong hero đã nâng lên `--ink-88` hoặc trắng đặc; `--ink-72` không còn dùng trong vùng hero.

### Chỉnh độ sáng Prism: dùng `glow`, đừng đụng scrim

Shader kết thúc bằng `tanh4()` — hàm **bão hòa**, nên pixel sáng nhất đã chạm trần `1.0` và tăng `glow`/`bloom` **không đẩy đỉnh cao hơn**, nó chỉ kéo thêm nhiều vùng lên gần đỉnh. Bảng ngưỡng ở trên vốn đã tính theo trường hợp xấu nhất là pixel trắng đặc, nên:

- **`glow` và `bloom` chỉnh tự do**, không ảnh hưởng ngưỡng AA. Đang dùng `glow 1` / `bloom 1`.
- **`--scrim-hero` mới là thứ quyết định.** Hạ nó là làm sáng toàn bộ nền kể cả vùng có chữ — cách chắc chắn nhất để mất AA.

Hệ quả thực tế của `glow` cao: nhiều diện tích chạm đỉnh hơn, tức là chữ nằm trên nền xấu nhất thường xuyên hơn thay vì may mắn rơi vào chỗ tối. Con số bảo đảm không đổi, nhưng đừng đọc "không ảnh hưởng AA" thành "bật hết cỡ cũng vô hại".

Hệ quả lên bảng màu mục 2: cơ sở tính đổi từ composite sương `#474F7A` sang "pixel Prism sáng nhất dưới scrim". Periwinkle `#C3C5FF` vẫn là accent, hairline hero vẫn 18%.

### Khi nào không tải WebGL

Ba điều kiện, giống hệt luật của video ở mục 6: `prefers-reduced-motion: reduce` · `navigator.connection.saveData` · thiết bị không có WebGL. Cả ba rơi về **nền đen phẳng** — scrim nằm trên nền đen chỉ là đen trên đen, vô hại.

### Núm chỉnh

`src/components/sections/hero-backdrop.tsx`: `timeScale` (tốc độ quay), `glow`, `hueShift` (xoay tông màu), `colorFrequency` (số dải màu), `noise`. Độ đậm scrim ở token `--scrim-core` / `--scrim-mid` / `--scrim-edge` trong `globals.css`.

**Luật một vệt sáng vẫn giữ nguyên.** Prism chỉ nằm trong hero, không được xuất hiện ở section nào khác. Dưới fold là đen phẳng.

---

## 6. Video nền — giờ là tuỳ chọn

Prism (§6bis) đã đủ làm nền hero: nó nạp sau khi trang vẽ xong nên không có phần tử LCP nào phải chờ, và khi thiết bị không có WebGL thì rơi về nền đen phẳng. Đây là phương án mặc định.

Nếu vẫn muốn video, đặt nó ở lớp z-0 **thay cho Prism**, dưới `.hero-scrim`. Scrim vẫn bắt buộc: video cũng là nền đổi theo từng frame, không có lớp nào khác bảo đảm tương phản cho chữ. Cả trang vẫn chỉ có một nền động trong hero, không chạy video chồng lên Prism.

- `<video autoplay muted loop playsinline>` — **đủ cả bốn**. Thiếu `muted` là trình duyệt chặn.
- **Bắt buộc có `poster`.** Ảnh poster là phần tử LCP: `fetchpriority="high"`, tuyệt đối không `loading="lazy"`.
- Tự host, ≤ 1,5 MB, ≤ 8 giây, có cả `.webm` và `.mp4`. **Không dùng HLS + hls.js** — thư viện đó ~200 KB, quá nặng cho một video nền ngắn.
- Khi `prefers-reduced-motion` hoặc `navigator.connection.saveData`: chỉ hiện poster, không tải video.
- URL Mux trong spec gốc là asset của người khác — sẽ hỏng hoặc bị gỡ. Phải là footage của bạn.

---

## 7. Component và form

**Tám trạng thái bắt buộc** cho mọi phần tử tương tác: default · hover · focus-visible · active · disabled · loading · error · success.

**Icon: chỉ Lucide.** Một bộ cho cả dự án.

**Nút:** `white-space: nowrap`. Nhãn nút xuống hai dòng trên mobile trông như lỗi.

**CTA chính trong hero dùng `.liquid-glass`** — chốt 28/07/2026, thay cho `border: 1px solid var(--line-hero)` phẳng trong bản xem thử. Lý do: nó và nút "Nhận tư vấn" trên nav là cùng một hành động, để hai kiểu viền khác nhau thì trông như hai hệ thiết kế.

Khi dùng `.liquid-glass`, **không được thêm** utility `border` hay `backdrop-blur-*` lên cùng phần tử: class này đã tự đặt `border: none` và `backdrop-filter: blur(4px)`. Thêm nữa thì viền phẳng chồng lên viền gradient `::before`, ra một đường dày không đều.

**Form — chỗ hệ thiết kế chạm vào pháp lý.** Mọi form thu thập thông tin phải có checkbox đồng ý **không tick sẵn**, nêu rõ mục đích, lưu bằng chứng đồng ý — Luật 91/2025/QH15.

Vì thế CTA morph trong hero **thu email rồi chuyển tiếp**, không phải là form lead hoàn chỉnh: sau khi nhập email, người dùng được đưa sang `/bao-gia` với form đầy đủ đã điền sẵn email, có checkbox đồng ý. Định nghĩa "lead qualified" của bạn cần tên công ty, mô tả nhu cầu và ngân sách — một ô email không tạo ra lead đó, nhưng nó là bước đầu hợp lý.

---

## 8. Giọng nội dung

Trực tiếp, cụ thể. Nói kết quả, không nói công nghệ.

- Được: *"Giảm 40% thời gian xử lý đơn cho một chuỗi 12 cửa hàng."*
- Không: *"Giải pháp công nghệ toàn diện, tối ưu hóa quy trình doanh nghiệp."*

**Không bịa số.** Chưa có case study thật thì để ô trống có nhãn, đừng điền "500+ khách hàng tin dùng". Người đọc nhận ra số bịa nhanh như nhận ra testimonial bịa.

Dấu nháy cong (" "), gạch ngang dài (—), dấu ba chấm (…). Số xếp cột thì `font-variant-numeric: tabular-nums`.

---

## 9. Responsive — sàn cứng

Kiểm ở **320 · 375 · 414 · 768 px** trước mỗi lần merge.

- Không cuộn ngang. `overflow-x: clip` trên cả `html` và `body`.
- Không có chữ bấm được nào xuống hai dòng.
- Track lưới chứa ảnh dùng `minmax(0, 1fr)`.
- Heading có `overflow-wrap: anywhere`.
- `100svh` chứ không `100vh` — iOS Safari tính cả thanh địa chỉ.
- Nav ẩn ba link dưới 768px, giữ logo + nút chính.

---

## 10. Chuyển sang React / Next.js

Bản xem thử là HTML/CSS thuần để mở nhanh. Ánh xạ sang stack thật:

| Trong preview | Trong dự án |
|---|---|
| `@keyframes rise` + `animation-delay` | `motion.div` với `initial`/`animate`/`transition.delay` — hoặc giữ CSS để khỏi tải framer-motion vào first load |
| `.liquid-glass` | Class trong `globals.css`, không phải utility Tailwind — `mask-composite` không có utility |
| `openCta` / `ctaForm` toggle | `useState` + `AnimatePresence mode="wait"` |
| Typewriter `setInterval` | `useEffect` có cleanup, tôn trọng `prefers-reduced-motion` |
| Chữ tiếng Việt trong HTML | `useTranslations()` hoặc MDX — không hard-code |
| `<html lang="vi">` | `params.locale` trong `app/[locale]/layout.tsx` |

Cân nhắc trước khi thêm framer-motion: hero chỉ có bốn phần tử vào một lần khi tải. CSS `@keyframes` làm được y hệt với 0 KB JS.

---

## Phụ lục — nội dung trong bản xem thử là tạm

Chữ trong các section dưới fold là văn bản mẫu, tồn tại để chứng minh font và hệ màu chạy đúng. Thay bằng nội dung thật sau khi xong bài tập định vị ở mục 2.1 của `KE-HOACH-DU-AN.md`.
