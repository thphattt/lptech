# Kế hoạch xây dựng Website Công ty Thiết kế Phần mềm

**Ngày lập:** 27/07/2026
**Người thực hiện:** Phat (tự phát triển)
**Thị trường:** Việt Nam — Phase 1 chỉ tiếng Việt, hạ tầng i18n giữ sẵn cho EN ở Phase 2
**Mục tiêu:** Thu hút khách hàng (lead gen) · Xây uy tín thương hiệu · SEO
**Phạm vi:** website marketing gọn — **thu hẹp ngày 27/07/2026**, xem mục 3

---

## 1. Mục tiêu và thước đo

Website không phải là "brochure online". Nó là một cỗ máy chuyển đổi: người lạ → người quan tâm → cuộc hẹn tư vấn. Mọi quyết định thiết kế và nội dung phía dưới đều phục vụ chuỗi này.

### KPI — đã hạ theo phạm vi thu gọn 27/07/2026

Cắt blog khỏi launch nghĩa là cắt cỗ máy traffic dài hạn. Giữ nguyên mốc cũ thì tự lừa mình. Số dưới đây là bản đã hạ, tính cho một site 8 URL không có blog:

| Chỉ số | Mốc tháng 3 | Mốc tháng 6 | Cách đo |
|---|---|---|---|
| Organic traffic / tháng | 80–150 phiên | 400–800 phiên | Google Search Console |
| Từ khóa top 10 Google | 2–5 từ | 8–15 từ | GSC / Google Keyword Planner |
| Lead qualified / tháng | 2–4 | 6–10 | Form submit + email |
| Tỷ lệ chuyển đổi trang dịch vụ | ≥ 2% | ≥ 3,5% | GA4 event |
| Lighthouse Performance (mobile) | ≥ 90 | ≥ 90 | PageSpeed Insights |
| Core Web Vitals | Pass toàn bộ | Pass toàn bộ | GSC Core Web Vitals |

**Mốc cũ (1.500–2.500 phiên tháng 6) giả định có blog chạy từ ngày đầu.** Không có blog thì traffic đến gần như chỉ từ bốn trang dịch vụ và trang bảng giá. Đó là traffic ít nhưng ý định mua cao — nên chỉ tiêu lead không tụt tương ứng với traffic.

**Đổi lại, bạn ra mắt sớm hơn 3 tuần.** Với một người làm part-time, ba tuần đó đáng giá hơn phần traffic chênh lệch — vì site chưa launch thì tạo ra đúng 0 lead.

Muốn lấy lại mốc cũ: bật blog ngay tuần đầu sau launch, 2 bài/tháng. Nội dung đã liệt kê ở mục 4.3.

**Định nghĩa "lead qualified":** có tên công ty thật + mô tả nhu cầu ≥ 1 câu + ngân sách hoặc timeline. Form phải bắt được 3 thông tin này, nếu không thì chỉ đếm được số spam.

### Điều KHÔNG làm ở phase 1

Ghi rõ để tránh mất thời gian: không làm portal khách hàng, không làm live chat AI, không làm dark mode toggle, không làm animation 3D nặng, không làm blog đa tác giả có phân quyền. Những thứ này đẹp trong demo nhưng không tạo ra lead nào trong 6 tháng đầu.

---

## 2. Định vị và đối tượng

Đây là phần quyết định 70% hiệu quả website, nhưng thường bị bỏ qua để nhảy vào code. **Hoàn thành phần này trước khi viết dòng code đầu tiên.**

### 2.1 Bài tập định vị (làm trong 1 buổi, viết ra giấy)

Điền vào ba câu sau, mỗi câu tối đa 25 từ:

1. **Chúng tôi làm gì:** "Chúng tôi xây dựng ___ cho ___ đang gặp vấn đề ___."
2. **Tại sao chọn chúng tôi thay vì đối thủ:** "Khác với ___ , chúng tôi ___."
3. **Bằng chứng:** "Ví dụ: ___ (dự án cụ thể + con số cụ thể)."

Nếu câu 1 điền được là "chúng tôi làm mọi loại phần mềm cho mọi doanh nghiệp" thì website sẽ không bán được gì. Thị trường dịch vụ phần mềm Việt Nam quá đông; chuyên biệt hóa là lối thoát duy nhất cho một công ty mới.

**Câu 1 đã trả lời** (27/07/2026): xây phần mềm quản lý và website cho doanh nghiệp vừa và nhỏ trong nước đang chạy bằng Excel và giấy tờ. Chi tiết ở mục 2.2.

**Câu 2 và 3 còn để trống** — và đó mới là phần khó. "Chúng tôi làm phần mềm quản lý cho SME" là câu hàng trăm công ty Việt Nam cũng đang viết. Muốn thu hẹp thêm, chọn một trong hai trục:

- **Theo ngành:** phân phối / bán lẻ chuỗi / sản xuất nhỏ / logistics / phòng khám. Chuyên một ngành cho phép bạn nói đúng ngôn ngữ của họ và tái sử dụng 60–70% giải pháp giữa các khách.
- **Theo cách làm:** ví dụ cam kết chạy được sau 6 tuần · làm từng quy trình một thay vì cả công ty · giá cố định công khai · bàn giao kèm đào tạo và cam kết nhân viên dùng được.

Trục thứ hai thường dễ hơn cho công ty mới, vì nó không cần bạn đã có sẵn khách trong ngành đó.

### 2.2 Chân dung khách hàng — chốt 27/07/2026

**Doanh nghiệp vừa và nhỏ trong nước đang cần số hóa.** Khách quốc tế và mảng thuê ngoài chuyển sang Phase 2, không làm song song.

| | |
|---|---|
| **Ai** | Chủ DN hoặc trưởng bộ phận vận hành, 35–55 tuổi, công ty 10–100 người |
| **Đang chạy bằng gì** | Excel, Zalo, giấy tờ, phần mềm cũ không ai dám đụng vào |
| **Nỗi đau** | Số liệu nhập hai ba lần · không biết tồn kho thật · báo cáo mất cả ngày để gom · nhân viên nghỉ là mất luôn quy trình trong đầu họ |
| **Điều họ sợ** | Trả tiền xong dự án bỏ dở · bị hét giá vì không đủ chuyên môn đánh giá · làm xong nhân viên không chịu dùng |
| **Người quyết định** | **Không rành kỹ thuật.** Họ không quan tâm stack, họ quan tâm sau ba tháng có đỡ hơn không |
| **Bằng chứng cần thấy** | Một công ty tương tự, cùng ngành hoặc cùng quy mô, kèm con số cụ thể. Hợp đồng rõ ràng. Cam kết bảo hành và bàn giao |
| **CTA phù hợp** | "Nhận tư vấn miễn phí" — form + số điện thoại + Zalo. Không dùng đặt lịch kiểu Cal.com, đối tượng này gọi điện |

**Ba hệ quả bắt buộc lên nội dung:**

1. **Nói kết quả vận hành, không nói công nghệ.** Không viết "chúng tôi dùng Next.js và Postgres". Viết "nhân viên kho không phải nhập lại số liệu hai lần". Họ đo bằng giờ tiết kiệm và số lỗi tránh được.
2. **Công khai khoảng giá.** Gần như mọi đối thủ trong nước giấu giá sau câu "liên hệ để được báo giá". Đưa khoảng giá theo loại dự án — dù rộng — vừa tạo tin cậy vừa lọc lead không đủ ngân sách trước khi bạn mất thời gian gặp mặt.
3. **Ảnh và case study phải rất "đời".** Giao diện site là tối, serif, kính mờ — ngôn ngữ của sản phẩm công nghệ cao cấp. Nội dung phải kéo lại bằng ảnh thật, tên công ty thật, con số thật, nếu không chủ DN sẽ thấy đẹp mà không thấy "dành cho mình".

## 3. Sitemap — bản thu gọn

Chốt ngày 27/07/2026: đây là **website marketing**, không phải cổng thông tin. Mục tiêu là làm cho người lạ tin đủ để bấm gửi form. Mọi trang không phục vụ việc đó bị đẩy sang sau launch.

```
/vi/                       Trang chủ
/vi/dich-vu/[slug]         4 trang, mỗi dịch vụ một trang
/vi/du-an                  Case study — danh sách + chi tiết
/vi/bang-gia               Khoảng giá theo loại dự án
/vi/lien-he                Form + điện thoại + Zalo

Phụ trợ: /chinh-sach-bao-mat  /dieu-khoan  /sitemap.xml  /robots.txt  /404
```

**Đã cắt khỏi launch**, không phải cắt vĩnh viễn:

| Trang | Vì sao hoãn | Khi nào làm |
|---|---|---|
| `/blog` | Máy SEO dài hạn, nhưng không ra lead trong 3 tháng đầu | Ngay sau launch, 2 bài/tháng |
| `/quy-trinh` | Gộp thành một khối trên trang chủ là đủ | Tách ra khi nội dung dài quá một màn |
| `/ve-chung-toi` | Công ty mới, chưa có đội ngũ và cột mốc để kể | Khi có 3+ người và 3+ dự án |
| `/bao-gia` | Trùng vai với `/lien-he` | Chỉ tách khi cần landing page riêng cho quảng cáo |
| `/tuyen-dung` | Chưa tuyển | Khi bắt đầu tuyển thật |

**Một trang KHÔNG được cắt: bốn trang dịch vụ riêng biệt.** Gộp bốn dịch vụ vào một trang thì trang đó cạnh tranh cho bốn ý định tìm kiếm khác nhau và không thắng cái nào. Mỗi trang là một file MDX — rẻ về công sức, mà đó chính là chỗ kiếm thứ hạng.

**Trang chủ gánh thêm việc** sau khi cắt: khối quy trình và khối giới thiệu ngắn giờ nằm trên trang chủ thay vì có trang riêng.

### 3.1 Nội dung từng trang trọng yếu

**Trang chủ** — 6 khối, gánh luôn phần quy trình và giới thiệu sau khi thu gọn sitemap:

1. **Hero**: một câu nói rõ làm gì cho ai. Không dùng "Giải pháp công nghệ toàn diện" — vô nghĩa.
2. **Dịch vụ**: bốn thẻ, mỗi thẻ một dòng kết quả, dẫn sang trang chi tiết. Web app custom có trọng lượng lớn hơn.
3. **Case study nổi bật**: hai dự án, mỗi cái một con số thật.
4. **Quy trình**: bốn bước, giải tỏa nỗi sợ "dự án bỏ dở". Đây là khối thay cho trang `/quy-trinh` đã cắt.
5. **Ai đứng sau**: hai ba câu về người làm, thay cho trang `/ve-chung-toi` đã cắt. Với công ty một người thì thành thật lại là lợi thế — khách biết chính xác ai nghe máy.
6. **CTA cuối**: form ngắn dẫn sang `/lien-he`.

**Trang dịch vụ chi tiết** (đây là trang kiếm SEO chính):
Vấn đề khách gặp → Chúng tôi giải quyết thế nào → Case study liên quan → **Khoảng giá và thời gian** → FAQ (5–7 câu, có schema FAQPage) → CTA.

Bốn dịch vụ cho Phase 1, tất cả đều thuộc mảng web. **Mobile app không lên site cho tới khi có dự án mobile đầu tiên bàn giao** — dịch vụ không có case study đứng sau làm khách nghi ngờ luôn những dịch vụ có.

| Dịch vụ | Bán cái gì | Vai trò trong phễu |
|---|---|---|
| **Landing page** | Một trang, một mục tiêu, có đo lường chuyển đổi | Cửa vào rẻ nhất. Khách thử việc trước khi giao việc lớn |
| **Website doanh nghiệp** | Trang giới thiệu, tuyển dụng, thu liên hệ | Nhu cầu phổ biến nhất, cạnh tranh gay nhất |
| **Website bán hàng** | Bán trực tuyến: giỏ hàng, thanh toán, kết nối vận chuyển | Có ngân sách hơn, vòng đời khách dài hơn |
| **Web app custom** | Phần mềm chạy trên web theo đúng quy trình của khách: kho, đơn, công nợ, nhân sự | **Nơi có biên lợi nhuận và sự khác biệt** |

**Đây là thang bậc, không phải bốn hộp ngang nhau.** Hai điều phải thiết kế theo:

1. **Neo giá.** Nếu landing page vài triệu và web app custom vài trăm triệu nằm cùng một lưới bốn thẻ đều nhau, cái đắt trông vô lý còn cái rẻ định nghĩa luôn công ty bạn trong đầu người đọc. Web app custom phải có trọng lượng thị giác lớn hơn — thẻ rộng gấp đôi, hoặc một khối riêng phía trên.
2. **Đường đi lên.** Landing page là cửa vào rẻ để khách thử. Trang dịch vụ landing page nên kết thúc bằng một câu dẫn sang web app custom, không phải kết thúc bằng CTA báo giá landing page. Giá trị vòng đời nằm ở bậc thang thứ tư.

**Cảnh báo về landing page.** Đây là món hàng phổ thông — bạn đang đứng cạnh template Wix và freelancer báo giá 3 triệu. Không thắng được bằng giá. Nếu giữ dịch vụ này, phải bán bằng thứ khác: đo lường chuyển đổi, A/B test, tốc độ tải, tích hợp với quảng cáo đang chạy. "Landing page giá rẻ" là cuộc đua xuống đáy.

**Case study** — theo khung Problem–Approach–Result:
Bối cảnh khách hàng → Vấn đề → Giải pháp (kèm ảnh giao diện) → Công nghệ → Kết quả có số → Trích dẫn khách hàng → CTA "Bạn có bài toán tương tự?"

> **Quan trọng:** 3 case study viết tử tế có giá trị hơn 15 case study sơ sài. Nếu chưa có dự án khách hàng, dùng dự án nội bộ / open source / dự án làm cho người quen và ghi rõ bối cảnh.

---

## 4. SEO và nội dung

### 4.1 Kiến trúc SEO kỹ thuật

- **URL**: sub-path `example.com/vi/`. Giữ prefix ngay từ Phase 1 để thêm `/en` sau không phải đổi URL.
- **hreflang**: Phase 1 chỉ một locale nên chưa cần. Nhưng helper `buildAlternates()` vẫn viết ngay từ đầu và mọi nội dung vẫn mang `translationKey` — thiếu trường này thì lúc thêm EN phải sửa lại toàn bộ frontmatter. Next.js **không** tự sinh thẻ hreflang, phải tự thêm qua `generateMetadata()`.
- **sitemap.xml**: Phase 1 liệt kê phẳng. Namespace `xhtml` để khai bản dịch chỉ cần khi có `/en`.
- **`lang="vi"`** trên thẻ `html` — nghe có vẻ hiển nhiên nhưng rất hay bị bỏ sót, và nó ảnh hưởng tới cách trình đọc màn hình phát âm.
- **Không tự động redirect theo IP.** Chưa cần ở Phase 1 vì chỉ có một locale, nhưng luật này giữ nguyên trong kiến trúc — lúc thêm `/en` nó là thứ quyết định bản `/vi` có được index hay không.
- **Structured data (JSON-LD)**: `Organization` + `LocalBusiness` (trang chủ), `Service` (trang dịch vụ), `Article` (blog), `FAQPage` (FAQ), `BreadcrumbList` (mọi trang).
- **Canonical** tự tham chiếu trên mọi trang.
- **Google Search Console**: khai báo property, submit sitemap ngay ngày launch. Khai luôn cả `www` và non-`www`.

### 4.2 Chiến lược từ khóa

Sau khi chốt định vị, bảng này đổi hướng: bỏ ý định thuê ngoài quốc tế, chuyển sang từ khóa giao dịch trong nước.

**Thứ tự ưu tiên SEO ngược với thứ tự dịch vụ.** Đây là điểm dễ làm sai nhất. Dịch vụ phổ thông nhất lại là từ khóa khó nhất — "thiết kế website" và "thiết kế landing page" bị các agency có domain 5–10 năm tuổi chiếm giữ, một domain mới gần như không có cửa trong 12 tháng đầu. Ngược lại "phần mềm quản lý kho theo yêu cầu" ít người làm nội dung tử tế, và người tìm nó đang ở cuối phễu.

| Ưu tiên | Nhóm từ khóa | Ví dụ | Trang đích |
|---|---|---|---|
| **1** | Web app theo nghiệp vụ — **đánh trước** | "phần mềm quản lý kho theo yêu cầu", "web app quản lý đơn hàng", "phần mềm quản lý công nợ cho doanh nghiệp nhỏ" | Web app custom |
| **2** | Có ý định giá | "chi phí làm phần mềm quản lý", "giá thiết kế website bán hàng", "làm web app hết bao nhiêu tiền" | `/bang-gia`, `/bao-gia` |
| **3** | Bán hàng / TMĐT | "thiết kế website bán hàng chuẩn SEO", "web bán hàng tích hợp thanh toán" | Website bán hàng |
| **4** | So sánh và quyết định | "nên dùng phần mềm có sẵn hay làm riêng", "khi nào cần bỏ Excel" | Blog trụ cột → dịch vụ |
| **5** | Phổ thông — **đánh sau, nuôi dài hạn** | "thiết kế website doanh nghiệp", "thiết kế landing page" | Website DN, Landing page |

**Ba nguyên tắc:**

1. Nhóm 1 và 3 luôn là trang dịch vụ, không phải blog. Blog phục vụ nhóm 4 và link nội bộ về dịch vụ.
2. **Nhóm "có ý định giá" là mỏ vàng bị bỏ quên.** Người gõ "chi phí làm phần mềm quản lý" đang ở cuối phễu, và gần như không ai trong nước làm nội dung tử tế cho nhóm này — vì họ đều giấu giá.
3. Bám từ khóa theo **nghiệp vụ** (kho, công nợ, bán hàng), không theo **công nghệ**. Khách của bạn không gõ "React" hay "web app" — họ gõ đúng cái đang làm họ đau.

> Con số độ khó phải tự kiểm bằng Google Keyword Planner hoặc bản free của Ahrefs trước khi chốt. Bảng trên là thứ tự ưu tiên theo lập luận, không phải số liệu đo được.

### 4.3 Lịch nội dung

- **Trước launch:** 4 bài blog tiếng Việt — để blog không trống ngày ra mắt.
- **Sau launch:** 2 bài/tháng, mỗi bài 1.200–2.000 từ, viết cho một từ khóa cụ thể.
- **Nội dung ưu tiên**, xếp theo khả năng ra lead:

  1. "Chi phí làm phần mềm quản lý 2026 — bảng giá thực tế theo loại dự án"
  2. "12 câu phải hỏi trước khi ký hợp đồng làm phần mềm"
  3. "Khi nào nên bỏ Excel — 5 dấu hiệu doanh nghiệp đã quá ngưỡng"
  4. "Mua phần mềm có sẵn hay làm riêng: so sánh chi phí thật sau 3 năm"

Bài dạng bảng giá và checklist tạo lead tốt nhất, vì người đọc đang ở giai đoạn chọn nhà cung cấp chứ không còn tìm hiểu.

**Một lưu ý về giọng viết.** Người đọc là chủ DN, không phải dev. Câu ngắn, ví dụ cụ thể, tránh từ chuyên môn không giải thích. Nếu một đoạn không nói được nó tiết kiệm bao nhiêu giờ hoặc tránh được lỗi gì, đoạn đó nên bị cắt.

---

## 5. Kiến trúc kỹ thuật

### 5.1 Stack đề xuất

| Lớp | Lựa chọn | Lý do |
|---|---|---|
| Framework | **Next.js 16 (App Router) + TypeScript** | SSG/ISR cho SEO tốt, React Server Components, hệ sinh thái lớn. Bản ổn định 16.2.6 dùng Turbopack mặc định, React 19.2. |
| Styling | **Tailwind CSS v4.3** + shadcn/ui | Tốc độ dựng UI, không phình CSS, dễ giữ nhất quán |
| i18n | **next-intl** | Hỗ trợ App Router tốt nhất hiện tại, có localized routing + pluralization |
| Nội dung | **Giai đoạn 1: MDX trong repo** → **Giai đoạn 2: Payload CMS 3** | Xem 5.2 |
| Form/Email | Server Action + **Resend** + lưu DB | Không phụ thuộc dịch vụ form bên thứ ba |
| Liên hệ nhanh | Nút gọi + link Zalo | Đối tượng này gọi điện. Cal.com để dành Phase 2 khi có khách quốc tế |
| DB | **Neon Postgres** (serverless, free tier) | Chỉ cần khi có Payload/lưu lead |
| Hosting | **Vercel** (Hobby free → Pro $20/th) | Deploy tự động, edge network có PoP Singapore/HK — độ trễ tốt cho VN |
| Ảnh | `next/image` + Vercel/Cloudinary | Tự động AVIF/WebP, ảnh hưởng trực tiếp LCP |
| Analytics | **GA4 + Google Search Console + Vercel Analytics** | Miễn phí, đủ dùng |
| Chống spam | **Cloudflare Turnstile** | Miễn phí, không phiền người dùng như reCAPTCHA |
| Version control | GitHub, nhánh `main` + `preview` | Vercel tự tạo preview URL mỗi PR |

### 5.2 Quyết định quan trọng: CMS hay không CMS?

Đây là ngã ba dễ chọn sai nhất.

**Giai đoạn 1 — MDX trong repo (khuyến nghị bắt đầu ở đây):**
Nội dung là file `.mdx` trong `content/`, commit qua Git. Chi phí 0đ, build nhanh, không có DB, không có lỗ hổng bảo mật admin panel. Phù hợp khi **chỉ bạn** sửa nội dung.

**Giai đoạn 2 — Payload CMS 3 (chuyển khi có người viết content không biết Git):**
Payload chạy **bên trong** ứng dụng Next.js như một package, không phải service riêng. Nghĩa là cùng repo, cùng deploy, cùng Postgres. Payload có localization gốc (một document, nhiều locale) — sẵn sàng cho bản `/en` ở Phase 2. MIT license, tự host miễn phí.

**Tại sao không dùng Sanity/Strapi/WordPress:**
- *Sanity*: tốt nhưng tính phí theo editor sau free tier, và GROQ là một ngôn ngữ query phải học.
- *Strapi*: là service riêng, phải deploy và bảo trì thêm một server — thừa cho một site marketing.
- *WordPress*: bạn đã chọn tự code; WordPress kéo theo gánh nặng bảo mật, plugin và hiệu năng không cần thiết.

**Đừng cài CMS ở tuần 1.** Rất nhiều dự án chết vì dựng CMS trước khi biết mình cần lưu những field gì.

### 5.3 Cấu trúc thư mục

Tài liệu nằm ở gốc repo, ứng dụng nằm trong `next-app/` (ADR-13). Vercel đặt Root Directory = `next-app`.

```
lptech/
├─ KE-HOACH-DU-AN.md · KIEN-TRUC-HE-THONG.md · design.md · tokens.css
├─ .github/workflows/ci.yml
└─ next-app/                              # Vercel Root Directory
   ├─ src/
   │  ├─ proxy.ts                         # middleware next-intl (Next 16 đổi tên)
   │  ├─ app/
   │  │  ├─ [locale]/
   │  │  │  ├─ layout.tsx                 # root layout, gán font theo locale
   │  │  │  ├─ page.tsx                   # trang chủ
   │  │  │  ├─ services/[slug]/page.tsx
   │  │  │  ├─ case-studies/[slug]/page.tsx
   │  │  │  ├─ blog/[slug]/page.tsx
   │  │  │  └─ contact/page.tsx
   │  │  ├─ globals.css                   # token — cổng duy nhất vào phần nhìn
   │  │  ├─ sitemap.ts
   │  │  └─ robots.ts
   │  ├─ components/
   │  │  ├─ ui/                           # primitive, không biết gì về domain
   │  │  ├─ sections/                     # Hero, SiteNav, ServiceGrid...
   │  │  └─ forms/
   │  ├─ lib/
   │  │  ├─ seo.ts                        # metadata + canonical + JSON-LD
   │  │  ├─ validation.ts                 # Zod schema lead
   │  │  ├─ content/
   │  │  │  ├─ types.ts                   # interface ContentSource
   │  │  │  └─ index.ts                   # điểm đổi khi lên Payload
   │  │  ├─ db.ts · mail.ts · analytics.ts
   │  ├─ i18n/
   │  │  ├─ routing.ts                    # bảng slug — nguồn sự thật URL
   │  │  ├─ navigation.ts                 # bản bọc Link/redirect
   │  │  ├─ request.ts
   │  │  └─ messages/{vi,en}.json
   ├─ content/
   │  ├─ services/{vi,en}/*.mdx
   │  ├─ case-studies/{vi,en}/*.mdx
   │  └─ blog/{vi,en}/*.mdx
   ├─ public/
   └─ next.config.ts                      # security headers + plugin next-intl
```

### 5.4 Hiệu năng — ràng buộc cứng

Đặt ngân sách hiệu năng ngay từ đầu, kiểm bằng CI:

- JS trang chủ, hai hạn mức tách riêng (ADR-16): **chặn hydrate < 175 KB gzip** · **tổng kể cả chunk nạp động < 240 KB gzip**. Sàn của Next 16 + React 19 cho trang rỗng là 142,7 KB (ADR-12). Bỏ qua script `noModule` khi đo.
- LCP **< 2,0s** trên 4G mô phỏng
- Không dùng font tự host quá 2 family, 3 weight; dùng `next/font` với `display: swap`
- Mọi ảnh qua `next/image`, có `width`/`height` để tránh CLS
- Animation: CSS transform/opacity thôi. Nếu muốn nhiều hơn, dùng Framer Motion nhưng chỉ import động ở component cần
- Chặn merge nếu Lighthouse CI < 90 (Performance/SEO/Accessibility)

### 5.5 Bảo mật & pháp lý

- HTTPS bắt buộc, HSTS
- Security headers: CSP, X-Frame-Options, Referrer-Policy (khai trong `next.config.ts`)
- Rate limit endpoint `/api/contact` (Upstash Redis free tier hoặc in-memory + Turnstile)
- Không commit `.env`; secrets đặt trong Vercel Environment Variables
- **Trang Chính sách bảo mật là bắt buộc** nếu thu thập thông tin liên hệ. Căn cứ pháp lý hiện hành: **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** (hiệu lực 01/01/2026) và **Nghị định 356/2025/NĐ-CP** — Nghị định 13/2023/NĐ-CP đã hết hiệu lực từ 01/01/2026. Yêu cầu thực tế với website: xin đồng ý rõ ràng trước khi thu thập (checkbox không tick sẵn), nêu rõ mục đích sử dụng, cho phép người dùng yêu cầu xóa dữ liệu, và công khai chính sách. Với khách EU thì thêm cookie consent cho GA4 (GDPR).
- Backup: nội dung nằm trong Git nên đã có bản sao; nếu dùng DB thì bật auto-backup của Neon.

---

## 6. Thiết kế

### 6.1 Nguyên tắc

Website công ty phần mềm bị đánh giá bằng chính giao diện của nó. Khách hàng nghĩ: "Nếu họ không làm nổi website của mình cho tử tế thì làm sao làm cho tôi?" Vì vậy chất lượng thiết kế ở đây là bằng chứng năng lực, không phải trang trí.

Tránh các dấu hiệu template hóa: gradient tím-xanh mặc định, hình minh họa người 3D chung chung, icon set nhàm, hero "Empowering businesses through innovative solutions".

### 6.2 Design system tối thiểu

- **Màu**: 1 màu thương hiệu + 1 màu nhấn + thang xám 9 bậc. Kiểm contrast đạt WCAG AA (4.5:1 cho text).
- **Font**: 1 font cho tiêu đề, 1 cho nội dung. **Phải kiểm tra dấu tiếng Việt** — nhiều font đẹp render dấu ngã/dấu mũ rất tệ. An toàn: Be Vietnam Pro, Inter, Manrope, Plus Jakarta Sans.
- **Thang kích thước**: 4px base grid, type scale 1.25.
- **Component**: Button (3 biến thể), Card, Badge, Input, Section wrapper, Nav, Footer. Chỉ chừng đó là đủ cho toàn site.
- **Ảnh**: ảnh team thật > stock photo. Nếu chưa có, dùng đồ họa trừu tượng/screenshot sản phẩm thay vì stock "doanh nhân bắt tay".

### 6.3 Việc cần làm trước khi code UI

1. Thu thập 5–8 website tham khảo (đối thủ trong nước + agency quốc tế bạn thấy đẹp), ghi rõ thích điểm nào.
2. Vẽ wireframe low-fidelity cho 4 trang: chủ, dịch vụ, case study, liên hệ. Vẽ tay hoặc Figma đều được.
3. Chốt design tokens (màu, font, spacing) thành file `globals.css` trước khi dựng component.

---

## 7. Roadmap — bản thu gọn

Ước tính cho **một người part-time ~15–20 giờ/tuần**. Sau khi cắt sitemap còn 8 URL, lộ trình rút từ 7 tuần xuống **4 tuần**.

### Sprint 0 — Nền tảng (Tuần 1)
- [ ] Trả lời câu 2 và 3 của bài định vị (mục 2.1) — **làm trước khi code**
- [ ] Chốt khoảng giá cho bốn dịch vụ. Không có số này thì `/bang-gia` vô nghĩa
- [ ] Nghiên cứu từ khóa: 20–30 từ, gán trang đích
- [ ] Domain, DNS, email doanh nghiệp
- [ ] Khởi tạo Next.js 16 + TypeScript + Tailwind + next-intl, chạy được `/vi`
- [ ] `lib/seo.ts`, `lib/env.ts`, `i18n/routing.ts`, ESLint boundaries
- **Deliverable:** repo deploy được lên Vercel, khung SEO đã đúng

### Sprint 1 — Trang chủ và dịch vụ (Tuần 2)
- [ ] Layout, nav, footer theo DNA đã chốt
- [ ] Trang chủ đủ 6 khối
- [ ] Pipeline MDX + 4 trang dịch vụ, nội dung thật
- [ ] JSON-LD: Organization, Service, FAQPage
- **Deliverable:** phần kiếm SEO đã xong, Lighthouse ≥ 90

### Sprint 2 — Bằng chứng và chuyển đổi (Tuần 3)
- [ ] Trang `/du-an` + 2–3 case study viết đầy đủ
- [ ] Trang `/bang-gia` với số thật
- [ ] Trang `/lien-he`: Server Action + Resend + Turnstile + rate limit + checkbox đồng ý
- **Deliverable:** đường dẫn từ người lạ tới lead chạy end-to-end

### Sprint 3 — Đánh bóng và launch (Tuần 4)
- [ ] Accessibility: bàn phím, focus ring, alt text, contrast
- [ ] Responsive 320 / 375 / 414 / 768px
- [ ] Cross-browser: Chrome, Safari iOS, Firefox, Edge
- [ ] Trang pháp lý: chính sách bảo mật, điều khoản
- [ ] 404, 500
- [ ] GA4, Search Console, submit sitemap, event cho form submit
- [ ] Đọc to toàn bộ nội dung một lượt để bắt câu lủng củng
- **Deliverable:** production launch

### Sau launch — việc định kỳ
- [ ] **Tuần đầu tiên: bật blog.** Đây là thứ kéo lại phần traffic đã hy sinh
- [ ] 2 bài/tháng theo danh sách ở mục 4.3
- [ ] Google Business Profile
- [ ] Mỗi thứ Hai một giờ xem GSC: từ khóa nào lên trang 2 thì tối ưu trang đó
- [ ] Mỗi dự án hoàn thành → một case study mới

## 8. Chi phí ước tính

### Bắt buộc (năm đầu)

| Khoản | Chi phí | Ghi chú |
|---|---|---|
| Domain `.com` | ~300.000đ/năm | `.vn` thêm ~750.000đ/năm nếu muốn giữ chỗ |
| Vercel Hobby | 0đ | Đủ cho giai đoạn đầu, giới hạn dùng phi thương mại |
| Google Workspace | ~170.000đ/user/tháng | Email chuyên nghiệp — không dùng Gmail cá nhân trên site |
| Resend | 0đ | Free tier 3.000 email/tháng |

| Neon Postgres | 0đ | Free tier |
| Số điện thoại doanh nghiệp + Zalo OA | 0đ | Kênh liên hệ chính của đối tượng này |
| Cloudflare Turnstile | 0đ | |
| **Tổng tối thiểu** | **~2,4 triệu đ/năm** | |

### Nên có

| Khoản | Chi phí | Khi nào cần |
|---|---|---|
| Vercel Pro | $20/tháng | Khi dùng thương mại thật sự / cần analytics chi tiết |
| Font bản quyền | $50–300 một lần | Nếu muốn khác biệt; Google Fonts vẫn ổn |
| Nhiếp ảnh team | 3–8 triệu đ | Ảnh thật tạo tin cậy hơn hẳn stock |
| Biên tập tiếng Anh bản xứ | 1–3 triệu đ | Chỉ cần ở Phase 2 khi mở bản `/en` |
| Ahrefs/Semrush | $99+/tháng | Không cần ngay; dùng GSC + Google Keyword Planner trước |
| Logo/brand identity | 5–20 triệu đ | Nếu chưa có bộ nhận diện |

---

## 9. Checklist trước khi launch

**Kỹ thuật**
- [ ] Lighthouse ≥ 90 cả 4 mục trên mobile
- [ ] Không có lỗi console trên production
- [ ] Tất cả link nội bộ hoạt động (chạy link checker)
- [ ] `robots.txt` không chặn nhầm; **kiểm tra kỹ** — đây là lỗi kinh điển làm site không được index
- [ ] Mọi file nội dung có `translationKey` — chưa dùng ở Phase 1 nhưng thiếu là phải sửa lại toàn bộ khi thêm EN
- [ ] Redirect www ↔ non-www, HTTP → HTTPS
- [ ] Favicon, Open Graph image, Twitter card cho mọi trang
- [ ] Form gửi thành công + email về đúng hộp thư + có trạng thái loading/lỗi

**Nội dung**
- [ ] Không còn "Lorem ipsum" hay placeholder nào
- [ ] Mỗi trang dịch vụ có khoảng giá hoặc lý do vì sao chưa nêu được
- [ ] Tất cả số liệu trong case study là số thật, có thể bảo vệ được
- [ ] Thông tin liên hệ chính xác trên mọi trang
- [ ] Trang chính sách bảo mật đã có

**Kinh doanh**
- [ ] Đã quyết định ai trả lời lead và trong bao lâu (mục tiêu: < 4 giờ làm việc)
- [ ] Có mẫu email trả lời lead sẵn
- [ ] Lead được ghi vào một nơi (Google Sheet cũng được, đừng để trong hộp thư)

---

## 10. Rủi ro và cách xử lý

| Rủi ro | Khả năng | Cách xử lý |
|---|---|---|
| Sa đà vào kỹ thuật, chậm ra mắt | **Cao** | Đóng băng phạm vi sau Sprint 0. Mọi ý tưởng mới ghi vào file `BACKLOG.md`, xử sau launch. |
| Nội dung viết mãi không xong | **Cao** | Viết nội dung TRƯỚC khi code trang đó. Đặt deadline riêng cho content, coi như task kỹ thuật. |
| Chưa có case study thật | Trung bình | Dùng dự án nội bộ/pet project, ghi rõ bối cảnh. Xin phép khách cũ được nêu tên — nhiều người sẽ đồng ý. |
| SEO không lên sau 3 tháng | Trung bình | Bình thường. Domain mới cần 4–6 tháng. Trong lúc đó chạy outbound và quan hệ sẵn có để có lead. |
| Công khai giá rồi bị đối thủ ép giá theo | Trung bình | Nêu khoảng kèm phạm vi công việc, không nêu đơn giá trần trụi. Cạnh tranh bằng sự rõ ràng, không bằng rẻ nhất. |
| Bảo trì bỏ bê sau launch | **Cao** | Đặt lịch cố định: 1 giờ mỗi thứ Hai xem GSC, 1 buổi mỗi tháng viết bài. |

---

## 11. Bước tiếp theo ngay bây giờ

1. **Hôm nay:** câu 1 của bài tập định vị đã xong (mục 2.2). Còn câu 2 — *"Khác với các công ty làm phần mềm khác, chúng tôi ___"* — và câu 3, ba dự án làm bằng chứng.
2. **Tuần này:** chốt danh sách 4–6 dịch vụ sẽ đưa lên site và 3 dự án dùng làm case study.
3. **Rồi:** khởi tạo repo và bắt đầu Sprint 0.

Khi xong bước 1 và 2, quay lại đây — tôi có thể dựng khung dự án Next.js với i18n và SEO đã cấu hình sẵn, hoặc viết nháp nội dung cho các trang dựa trên định vị bạn chọn.

---

## Nguồn tham khảo

- [Next.js — Internationalization guide](https://nextjs.org/docs/pages/guides/internationalization)
- [Hreflang Complete Guide 2026 (with Next.js examples)](https://fridamarketing.com/seo/technical-seo/hreflang-complete-guide-nextjs-2026)
- [Next.js Multilingual SEO: Ensuring Every Language Gets Indexed](https://eastondev.com/blog/en/posts/dev/20251225-nextjs-i18n-seo/)
- [Sanity vs Strapi vs Payload CMS: an honest comparison for 2026](https://dev.to/nayankyada/sanity-vs-strapi-vs-payload-cms-an-honest-comparison-for-2026-44li)
- [Headless CMS Pricing 2026: Strapi Cloud, Payload, Contentful & Self-Hosted TCO](https://elmapicms.com/mp/headless-cms-pricing)
- [Next.js App Router in 2026: Is It Ready for Production?](https://meisteritsystems.com/news/next-js-app-router-in-2026-is-it-ready-for-production/)
- [Lead Generation Tactics for Digital Agencies in 2026](https://almcorp.com/blog/lead-generation-tactics-digital-agencies-2026/)
- [Luật Bảo vệ dữ liệu cá nhân chính thức có hiệu lực từ 01/01/2026 — Báo Chính phủ](https://baochinhphu.vn/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-tu-ngay-mai-1-1-2026-102251231155609721.htm)
- [Tailwind CSS 4.2/4.3 release notes](https://tailwindcss.com/blog)
