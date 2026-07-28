# Hướng dẫn làm việc trong repo lptech

Website công ty phần mềm, tối ưu cho lead gen và SEO. Xem [KE-HOACH-DU-AN.md](./KE-HOACH-DU-AN.md) cho phạm vi và lộ trình, [KIEN-TRUC-HE-THONG.md](./KIEN-TRUC-HE-THONG.md) cho kiến trúc, [design.md](./design.md) cho giao diện.

## Định vị — chốt 27/07/2026

**Khách hàng: doanh nghiệp vừa và nhỏ trong nước đang cần số hóa.** Chủ DN hoặc trưởng vận hành, không rành kỹ thuật, công ty 10–100 người, đang chạy bằng Excel và giấy tờ.

**Bốn dịch vụ Phase 1, đều thuộc mảng web:** landing page · website doanh nghiệp · website bán hàng · **web app custom**. Đây là thang bậc chứ không phải bốn hộp ngang nhau — web app custom là nơi có biên lợi nhuận, phải có trọng lượng thị giác lớn hơn ba cái kia để tránh bị neo giá xuống. Trang landing page phải dẫn lên web app custom, không kết thúc bằng CTA báo giá landing page.

**Ưu tiên SEO ngược với thứ tự dịch vụ.** "thiết kế website", "thiết kế landing page" bị agency domain 5–10 năm chiếm — đánh sau. "phần mềm quản lý kho theo yêu cầu" ít cạnh tranh và người tìm ở cuối phễu — đánh trước.

**Mobile app không đưa lên site** cho tới khi có dự án mobile đầu tiên bàn giao — dịch vụ không có case study đứng sau làm khách nghi ngờ luôn những dịch vụ có.

**Phase 1 chỉ tiếng Việt.** Hạ tầng i18n dựng đầy đủ ngay từ đầu (prefix `/vi`, `routing.ts`, `translationKey`, font gán theo locale) nhưng không viết nội dung EN. Thêm `/en` ở Phase 2 chỉ là thêm file nội dung.

Hệ quả lên mọi nội dung: **nói kết quả vận hành, không nói công nghệ.** Không viết "chúng tôi dùng Next.js và Postgres" — viết "nhân viên kho không phải nhập lại số liệu hai lần". Bám từ khóa theo nghiệp vụ (kho, công nợ, bán hàng), không theo công nghệ. Công khai khoảng giá — gần như mọi đối thủ giấu, và đó là lợi thế.

## Quy tắc số một

**`KIEN-TRUC-HE-THONG.md` là ràng buộc, không phải gợi ý.** Đọc nó trước khi viết code hoặc đề xuất phương án kỹ thuật. Nếu một yêu cầu mâu thuẫn với kiến trúc, nói ra và đề xuất sửa tài liệu trước — không được lặng lẽ đi chệch. Mọi quyết định kỹ thuật có trọng lượng phải thêm vào bảng ADR ở **Phụ lục** của tài liệu đó, kèm phương án đã loại và lý do.

## Tám ràng buộc dễ vi phạm nhất

Đây là những chỗ khác với mặc định của Next.js. Kiểm lại trước mỗi PR.

1. **Đọc nội dung chỉ qua `ContentSource`** (`src/lib/content/types.ts`). Không `fs.readFile` hay `fetch` nội dung trong page/component. Đây là thứ giữ cho việc lên Payload CMS ở Phase 2 chỉ tốn một dòng.
2. **Mọi nội dung có `translationKey`** trong frontmatter. Slug VI và EN khác nhau nên không ghép được bằng slug. Thiếu nó thì hreflang sai và nút đổi ngôn ngữ nhảy về trang chủ.
3. **Không auto-redirect theo IP hay `Accept-Language`.** Googlebot crawl từ IP Mỹ, bản `/vi` sẽ không được index. Chỉ gợi ý bằng banner, lưu vào cookie `NEXT_LOCALE`.
4. **Tĩnh mặc định.** Chỉ submit form và webhook được chạy động. Không gọi `cookies()`, `headers()`, không dùng `searchParams` trong trang marketing — chạm vào là route tự chuyển sang dynamic mà không có cảnh báo. Kiểm bằng ký hiệu route trong output `next build`.
5. **Ghi lead vào Postgres trước, gửi email sau.** Email lỗi thì không được báo lỗi cho người dùng — lead đã an toàn trong DB.
6. **Phụ thuộc đi một chiều:** route → section → ui; tất cả được dùng `lib`; `lib` không bao giờ import component. Ép bằng `import/no-restricted-paths`.
7. **`'use client'` chỉ ở component lá.** Không bao giờ trong `app/layout.tsx` hay `app/page.tsx`.
8. **Metadata luôn qua helper trong `lib/seo.ts`.** Không trang nào tự viết thẻ meta.

## Giao diện — DNA đã chốt ngày 27/07/2026

**`design.md` là ràng buộc ngang với `KIEN-TRUC-HE-THONG.md`.** Token trong `tokens.css`, bản dựng mẫu ở `design-preview.html`. Đây là DNA do chủ dự án chọn, không phải mặc định của công cụ — **không thay bằng "phương án tốt hơn"**. Nếu thấy vấn đề thật, nêu ra và chờ quyết định, đừng tự sửa.

Bất biến: nền `#000000` · hero `100svh` · nav pill `.liquid-glass` với viền gradient dùng `mask-composite` · heading serif đổ gradient `background-clip: text` · tagline viết hoa `letter-spacing: 0.2em` · body Inter 300–600 · motion trượt lên kèm mờ dần, easing `cubic-bezier(0.16, 1, 0.3, 1)`, trễ 100/400/800ms, chỉ chạy một lần khi tải · CTA biến hình nút → ô email, placeholder gõ 60ms/ký tự, icon check, tự về sau 4 giây · `::selection` nền trắng chữ đen.

**Nền động chỉ nằm trong hero, dưới fold là đen phẳng.** Cả trang đúng một vệt sáng ở đúng một chỗ — thêm nền động thứ hai là rơi sang thẩm mỹ "AI tạo ra".

**Nền hero là Prism (WebGL/ogl), chốt 28/07/2026** — lớp sương Midnight Mist **đã bỏ hẳn**, xem `design.md` §6bis và ADR-15. Xếp lớp bắt buộc:

```
z-0   .prism-layer   Prism — nạp động sau lượt vẽ đầu
z-1   .hero-scrim    màn tối — KHÔNG được gỡ
z-10  nội dung
```

`.hero-scrim` không phải trang trí. Prism là trường màu **động, đổi theo pixel và theo frame** — scrim là thứ duy nhất giữ chữ đọc được.

**Scrim phải phẳng đều**, tuyệt đối không dùng gradient: lớp che có chỗ đậm chỗ nhạt bị mắt đọc ra như một vệt tối lơ lửng giữa màn hình.

Đang dùng `--scrim-hero: rgba(0,0,0,0.45)` **kèm bóng đổ ôm chữ** (`.text-halo`, `.title-halo`). Ở mức này heading 64px đạt AA (chữ lớn cần 3:1, được 3,4:1) nhưng **chữ nhỏ hụt chuẩn chính thức** (3,4:1 so với 4,5:1) — bóng đổ bù trên thực tế, còn WCAG thì không tính bóng đổ. Đây là đánh đổi có chủ ý, ghi ở `design.md` §6bis. Muốn không còn khoảng hụt: đưa scrim về 0.54. `--ink-72` không còn dùng trong hero.

Heading dùng `background-clip: text` nên `text-shadow` không ăn — phải là `filter: drop-shadow()`.

**Chỉnh độ sáng Prism bằng `glow`/`bloom`, không đụng scrim.** Shader kết thúc bằng `tanh4()` nên đỉnh sáng đã bão hòa ở 1.0 — tăng `glow` không đẩy đỉnh cao hơn, và bảng ngưỡng vốn đã tính theo pixel trắng đặc. Ngược lại hạ scrim là làm sáng cả vùng có chữ, mất AA ngay. Xem `design.md` §6bis cho bảng ngưỡng đầy đủ.

Accent vẫn là periwinkle `#C3C5FF` chứ **không phải** indigo gốc `#6366F1`; hairline trong hero vẫn 18% chứ không phải 10%. `--ink-38` không bao giờ đặt lên vùng hero.

Prism **nạp động** (`ssr: false` + `requestIdleCallback`), không được đưa vào first-load. Không tải WebGL khi `prefers-reduced-motion`, khi `saveData`, hoặc khi thiết bị không hỗ trợ — cả ba rơi về nền đen phẳng.

Ba giá trị lệch spec gốc, **có lý do, không được hoàn tác**:

1. **Font display gán theo locale.** `/en` dùng Instrument Serif; `/vi` dùng Newsreader ở `opsz 72`. Instrument Serif không có `vi_Latn` và không có dải U+1EA0–U+1EF9.
2. **`line-height` heading là 1,18**, kèm `padding-block-start: 0.1em`. Ở 1,1 thì dấu của ế ộ ữ bị cắt, và hộp `background-clip` không bao hết dấu.
3. **`100svh` chứ không `100vh`.** iOS Safari tính cả thanh địa chỉ, hero tràn và CTA bị đẩy khỏi màn hình.

Không dùng hls.js hay stream của bên thứ ba — riêng thư viện đã ~200 KB, vượt hạn mức 150 KB gzip. Video phải tự host, đủ `autoplay muted loop playsinline`, có `poster` với `fetchpriority="high"`, tuyệt đối không `loading="lazy"` trên phần tử LCP.

Cân nhắc trước khi thêm framer-motion: hero chỉ có bốn phần tử vào một lần khi tải, CSS `@keyframes` làm được y hệt với 0 KB JS.

## Ngôn ngữ

- Nội dung, tài liệu, commit message: tiếng Việt.
- Tên biến, hàm, file, type: tiếng Anh.
- Không hard-code chuỗi hiển thị trong component — dùng `useTranslations()` hoặc MDX.

## Cổng chất lượng

Không merge nếu: TypeScript lỗi · ESLint warning · route marketing bị đánh dấu dynamic · Lighthouse < 90 · **file MDX thiếu `translationKey`** · vượt một trong hai hạn mức JS dưới đây.

| Hạng mục | Hạn mức | Hiện tại |
|---|---|---|
| JS **chặn hydrate** (script trong HTML đầu) | < **175 KB** gzip — không nới thêm | 158,7 KB |
| JS **tổng** trang chủ, kể cả chunk nạp động | < **240 KB** gzip | 173,9 KB |

> Hai con số chứ không phải một (ADR-16): thứ làm chậm LCP là JS chặn hydrate, không phải tổng byte. **Hiệu ứng motion thêm sau này mặc định phải nạp động** để rơi vào cột 240 KB. Khi đo, **bỏ qua script có thuộc tính `noModule`** (chunk polyfill ~39 KB của Next, trình duyệt hiện đại không tải).

> Luật cũ là "file MDX thiếu bản dịch tương ứng". Đã đổi ngày 27/07/2026 khi thu phạm vi Phase 1 về một ngôn ngữ — xem ADR-09. `translationKey` vẫn bắt buộc vì thiếu nó thì lúc thêm `/en` phải sửa lại toàn bộ frontmatter.

## Phạm vi đã đóng băng

Stack đã chốt sau khi cân nhắc — **không đề xuất thay thế**: Next.js 16 App Router · Tailwind v4 + shadcn/ui · next-intl · MDX trong repo · Neon Postgres · Resend · Turnstile · Vercel · Zod. Cal.com để dành Phase 2 cùng bản `/en`. Đã loại: Sanity, Strapi, WordPress, REST endpoint cho form, dựng CMS ngay tuần 1.

Phase 1 **cố ý không làm**: portal khách hàng · live chat AI · dark mode toggle · animation 3D · blog đa tác giả phân quyền · schema CRM đầy đủ. Payload CMS chỉ vào cuộc khi có người viết nội dung không dùng Git — không phải "khi rảnh".

Rủi ro số một của dự án là sa đà kỹ thuật làm chậm ra mắt. Sau Sprint 0, mọi ý tưởng mới ghi vào `BACKLOG.md` và xử lý sau launch. Trong mỗi sprint: **viết nội dung trước, code trang sau**.

Người thực hiện làm một mình, part-time ~15–20 giờ/tuần. Ưu tiên phương án một người duy trì nổi; cảnh báo khi một đề xuất vượt quá quỹ thời gian đó.

## Pháp lý — bắt buộc, không phải tùy chọn

Luật Bảo vệ dữ liệu cá nhân **91/2025/QH15** + Nghị định **356/2025/NĐ-CP** (NĐ 13/2023 hết hiệu lực từ 01/01/2026). Mọi form thu thập thông tin: checkbox đồng ý **không tick sẵn**, lưu bằng chứng đồng ý vào cột `consent`, nêu rõ mục đích sử dụng, có trang chính sách bảo mật, cho phép người dùng yêu cầu xóa dữ liệu. Khách EU thì thêm cookie consent trước khi nạp GA4.
