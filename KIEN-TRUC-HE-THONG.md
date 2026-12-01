# Kiến trúc hệ thống — Website lptech

**Ngày lập:** 27/07/2026
**Đi kèm:** [KE-HOACH-DU-AN.md](KE-HOACH-DU-AN.md)
**Phạm vi:** kiến trúc cho Phase 1 (MDX, không CMS, **chỉ tiếng Việt**) và đường nâng cấp lên Phase 2 (Payload CMS + bản `/en`) mà **không phải viết lại**.

---

## 0. Nguyên tắc kiến trúc

Bốn nguyên tắc dưới đây quyết định mọi lựa chọn phía sau. Khi phân vân, quay lại đây.

1. **Tĩnh trước, động sau.** Mặc định mọi trang là static/ISR. Chỉ hai thứ được phép chạy động: submit form và webhook. Đây là điều giữ Lighthouse ≥ 90 và chi phí ≈ 0.
2. **Một đường nối duy nhất tới nội dung.** Toàn bộ app đọc nội dung qua *một* interface (`ContentSource`). Đổi MDX → Payload chỉ thay một implementation, không đụng vào trang nào. Đây là điểm quan trọng nhất cho "hoạt động tốt về sau".
3. **Bí mật không bao giờ rời server.** Không có API key nào trong client bundle. Form dùng Server Action, không dùng public REST endpoint.
4. **Locale là tham số, không phải bản sao.** Không bao giờ có hai cây component cho VI và EN. Chỉ có một cây, nhận `locale` từ route.

---

## 1. Kiến trúc tổng thể (System Context)

```mermaid
flowchart TB
    subgraph users["Người dùng"]
        VN["Khách VN<br/>(mobile, 4G)"]
        SME["Chủ DN vừa và nhỏ<br/>(desktop văn phòng)"]
        BOT["Googlebot / Bingbot"]
    end

    subgraph edge["Vercel Edge Network — PoP Singapore/HK"]
        CDN["CDN Cache<br/>HTML tĩnh + ảnh AVIF/WebP"]
        MW["Middleware next-intl<br/>phát hiện & gắn locale"]
    end

    subgraph app["Ứng dụng Next.js 16 — App Router"]
        RSC["React Server Components<br/>render trang"]
        SA["Server Actions<br/>xử lý form"]
        SEOL["SEO layer<br/>metadata · hreflang · sitemap · JSON-LD"]
        CS["ContentSource<br/>(interface)"]
    end

    subgraph data["Nguồn dữ liệu"]
        MDX["content/**.mdx<br/>trong Git — Phase 1"]
        PAYLOAD["Payload CMS 3<br/>Phase 2"]
        DB[("Neon Postgres<br/>bảng leads")]
    end

    subgraph ext["Dịch vụ ngoài"]
        TS["Cloudflare Turnstile"]
        RESEND["Resend — email"]
        PHONE["Điện thoại + Zalo<br/>kênh chính của đối tượng này"]
        GA["GA4 + Search Console"]
    end

    VN --> CDN
    SME --> CDN
    BOT --> CDN
    CDN --> MW --> RSC
    RSC --> CS
    RSC --> SEOL
    CS --> MDX
    CS -.Phase 2.-> PAYLOAD
    PAYLOAD -.-> DB

    VN -->|"submit form"| SA
    SME -->|"submit form"| SA
    SA --> TS
    SA --> DB
    SA --> RESEND
    SME -.->|"gọi điện / Zalo"| PHONE
    VN -.->|"pageview / event"| GA
```

**Đọc sơ đồ:** đường đậm là đường đi của 99% lượt truy cập — chạm CDN rồi trả HTML tĩnh, không đụng DB. Chỉ khi người dùng bấm gửi form mới có một request động duy nhất đi vào Server Action.

---

## 2. Phân tầng ứng dụng

Bốn tầng, phụ thuộc chỉ đi **một chiều từ trên xuống**. Tầng dưới không bao giờ import tầng trên.

```mermaid
flowchart TB
    subgraph L1["① Tầng Route — src/app/locale/"]
        R["page.tsx · layout.tsx<br/>generateStaticParams · generateMetadata<br/>chỉ điều phối, không chứa logic"]
    end

    subgraph L2["② Tầng Section — components/sections/"]
        S["Hero · ServiceGrid · CaseStudyCard<br/>ProcessSteps · Testimonials · CTA<br/>nhận data qua props, không tự fetch"]
    end

    subgraph L3["③ Tầng UI — components/ui/"]
        U["Button · Card · Badge · Input<br/>Section · Nav · Footer<br/>không biết gì về domain"]
    end

    subgraph L4["④ Tầng Lib — src/lib/"]
        C["content/ — ContentSource"]
        SEO["seo.ts — metadata + hreflang"]
        V["validation.ts — Zod schema"]
        M["mail.ts · db.ts · analytics.ts"]
    end

    L1 --> L2 --> L3
    L1 --> L4
    L2 -.chỉ dùng type.-> L4
```

| Tầng | Được phép | Cấm |
|---|---|---|
| ① Route | gọi `ContentSource`, `generateMetadata`, truyền props xuống | viết JSX phức tạp, gọi DB trực tiếp |
| ② Section | nhận props, dựng bố cục, dùng UI primitives | `fetch`, đọc file, biết về locale routing |
| ③ UI | style, a11y, biến thể | import từ `sections/` hoặc `lib/` |
| ④ Lib | I/O, validation, tích hợp ngoài | import React component |

**Vì sao quan trọng:** khi chuyển sang Payload ở Phase 2, chỉ tầng ④ thay đổi. Nếu để component tự `fetch` thì lúc đó phải sửa hàng chục file.

**Ép bằng máy, đừng ép bằng kỷ luật.** Quy tắc phân tầng không được lint kiểm tra là quy tắc sẽ bị phá vỡ vào tuần thứ ba. Cấu hình `import/no-restricted-paths` trong ESLint ngay ở commit đầu:

```js
'import/no-restricted-paths': ['error', {
  zones: [
    { target: './src/lib',           from: './src/components' },
    { target: './src/lib',           from: './src/app' },
    { target: './src/components/ui', from: './src/components/sections' },
    { target: './src/components',    from: './src/app' },
  ],
}]
```

Thêm một quy tắc nữa: `'use client'` chỉ được xuất hiện trong `components/`, không bao giờ trong `app/layout.tsx` hay `app/page.tsx` — đặt ở đó là biến cả cây con thành client và mất sạch lợi ích của RSC.

---

## 3. Đường nối nội dung — `ContentSource`

Đây là chỗ dễ làm sai nhất và tốn nhất nếu sai. Định nghĩa interface **trước**, viết implementation sau.

```mermaid
flowchart LR
    PAGES["Các trang<br/>services · case-studies · blog"] --> IFACE

    subgraph IFACE["ContentSource — src/lib/content/types.ts"]
        M1["listServices(locale)"]
        M2["getService(locale, slug)"]
        M3["listCaseStudies(locale, filter?)"]
        M4["listPosts(locale, page)"]
        M5["getAllSlugs(type, locale)"]
    end

    IFACE --> IMPL1["MdxContentSource<br/>Phase 1 — đọc content/**.mdx<br/>gray-matter + next-mdx-remote"]
    IFACE -.Phase 2.-> IMPL2["PayloadContentSource<br/>gọi Local API của Payload"]

    IMPL1 --> FS["Filesystem<br/>đọc lúc build"]
    IMPL2 -.-> PG[("Postgres")]
```

```ts
// src/lib/content/index.ts — điểm đổi duy nhất khi lên Phase 2
export const content: ContentSource = new MdxContentSource();
```

**Hợp đồng dữ liệu** (frontmatter MDX = trường trong Payload, đặt tên giống nhau ngay từ đầu):

```yaml
# content/services/vi/phan-mem-quan-ly-kho.mdx
title: "Phần mềm quản lý kho cho SME"
slug: "phan-mem-quan-ly-kho"
translationKey: "warehouse-management"   # ← nối bản VI ↔ EN, BẮT BUỘC
excerpt: "Giảm 40% thời gian kiểm kho..."
order: 2
seo:
  metaTitle: "..."
  metaDescription: "..."
  ogImage: "/og/warehouse.png"
faq:
  - q: "Chi phí bao nhiêu?"
    a: "..."
publishedAt: 2026-08-01
draft: false
```

> **`translationKey` là trường sống còn — kể cả khi Phase 1 chỉ có một ngôn ngữ.** Nó là thứ duy nhất cho phép sinh hreflang đúng chiều và làm nút chuyển ngôn ngữ nhảy sang **đúng trang tương ứng** thay vì về trang chủ. Phase 1 chưa dùng đến nó, nhưng thiếu nó thì lúc thêm `/en` phải sửa lại toàn bộ frontmatter đã viết. Đây là lý do nó nằm trong cổng chất lượng CI.

---

## 4. Routing & i18n

> **Next.js 16 đổi tên `middleware.ts` thành `proxy.ts`.** Nội dung vẫn là middleware của next-intl. File nằm ở `src/proxy.ts` (cùng cấp với `src/app`). Sơ đồ dưới đây giữ tên cũ để dễ đối chiếu với tài liệu next-intl.

```mermaid
flowchart TB
    REQ["Request tới<br/>/vi/dich-vu/phan-mem-quan-ly-kho"]

    subgraph MW["proxy.ts — next-intl middleware"]
        D1{"URL có prefix locale?"}
        D2["Đọc cookie NEXT_LOCALE<br/>mặc định vi"]
        D3["Rewrite về route nội bộ<br/>services/slug"]
    end

    PAGE["page.tsx nhận locale và slug"]
    SW["Language switcher<br/>tra translationKey<br/>Phase 2"]
    OUT["/en/services/warehouse-management<br/>Phase 2"]

    REQ --> D1
    D1 -->|"có"| D3
    D1 -->|"không"| D2
    D2 --> D3
    D3 --> PAGE
    PAGE --> SW
    SW --> OUT
```

**Bảng ánh xạ slug** khai trong `src/i18n/routing.ts` — một nguồn sự thật duy nhất cho toàn bộ đường dẫn. **Cột EN khai sẵn ngay Phase 1 dù chưa có nội dung** — khai muộn nghĩa là lúc thêm `/en` phải đụng lại vào routing:

| Route nội bộ | VI | EN (Phase 2) | Phase 1? |
|---|---|---|---|
| `/services` | `/vi/dich-vu` | `/en/services` | ✓ |
| `/services/[slug]` | `/vi/dich-vu/[slug]` | `/en/services/[slug]` | ✓ 4 trang |
| `/case-studies` | `/vi/du-an` | `/en/case-studies` | ✓ |
| `/pricing` | `/vi/bang-gia` | `/en/pricing` | ✓ |
| `/contact` | `/vi/lien-he` | `/en/contact` | ✓ |
| `/process` | `/vi/quy-trinh` | `/en/process` | hoãn — thành khối trên trang chủ |
| `/about` | `/vi/ve-chung-toi` | `/en/about` | hoãn |
| `/blog` | `/vi/blog` | `/en/blog` | hoãn — bật ngay sau launch |
| `/get-a-quote` | `/vi/bao-gia` | `/en/get-a-quote` | hoãn — trùng vai với `/lien-he` |

**Khai cả hàng đã hoãn ngay từ đầu.** `routing.ts` là nguồn sự thật cho URL; thêm route sau khi đã có thứ hạng thì rẻ, nhưng *đổi* route đã index thì đắt. Khai sẵn, chỉ chưa tạo file nội dung.

**Ba luật cứng:**
1. Middleware **không** redirect theo IP hay `Accept-Language` — chỉ gợi ý bằng banner. (Auto-redirect = bản VI không bao giờ được index.)
2. Mọi `<Link>` phải dùng bản bọc của next-intl, không dùng `next/link` trực tiếp — nếu không, slug bản địa hóa sẽ sai.
3. Không có locale nào là "gốc". `/vi` và `/en` đều có prefix, kể cả mặc định.

---

## 5. Chiến lược render theo từng route

| Route | Chiến lược | Lý do |
|---|---|---|
| `/[locale]` (trang chủ) | **SSG** | Nội dung đổi theo deploy |
| `/[locale]/services/*` | **SSG** + `generateStaticParams` | Trang SEO chính, phải nhanh nhất |
| `/[locale]/case-studies/*` | **SSG** | |
| `/[locale]/blog/*` | **SSG** → **ISR 1h** khi lên Payload | Phase 1 không cần ISR |
| `/[locale]/bang-gia` | **SSG** | Trang khoảng giá — quyết định sau khi chốt định vị |
| `/[locale]/contact`, `/get-a-quote` | **Static shell** + Server Action | Chỉ phần POST là động |
| `/sitemap.xml`, `/robots.txt` | Sinh lúc build | |
| `/api/contact` (nếu cần) | **Dynamic, Node runtime** | Cần DB driver + SDK email |
| Nút gọi + link Zalo | Server component, chỉ là thẻ `<a>` | 0 KB JS. Cal.com embed để dành Phase 2 |

**Ngân sách hiệu năng gắn vào CI** (chặn merge nếu vượt) — **hai con số, không phải một**:

| Hạng mục | Hạn mức | Vì sao tách ra |
|---|---|---|
| JS **chặn hydrate** (script trong HTML đầu) | **< 175 KB gzip** | Đây mới là thứ làm chậm LCP và trì hoãn tương tác. Con số này **không được nới thêm**. |
| JS **tổng** trang chủ, kể cả chunk nạp động | **< 240 KB gzip** | Hiệu ứng nạp sau lượt vẽ đầu không hại LCP, nhưng vẫn tốn băng thông và pin — phải có trần. |

Hiện tại: **158,7 KB chặn hydrate · 15,2 KB nạp sau · 173,9 KB tổng.**

> Lịch sử: 150 KB → 175 KB ngày 28/07/2026 (ADR-12, sàn framework là 142,7 KB) → tách hai con số cùng ngày (ADR-16, để có chỗ cho hiệu ứng motion).
>
> **Cách đo đúng:** chỉ tính script KHÔNG có thuộc tính `noModule`. Next phát một chunk polyfill ~38,7 KB gzip gắn `noModule` — trình duyệt hiện đại bỏ qua hoàn toàn. Cộng nhầm nó vào là tự báo động giả 39 KB.
>
> **Hệ quả cho mọi hiệu ứng thêm sau này:** mặc định phải nạp động (`ssr: false` + chờ qua lượt vẽ đầu) để rơi vào cột 240 KB. Đưa thẳng vào first-load chỉ được phép khi hiệu ứng đó là phần tử LCP.

---

## 6. Luồng chuyển đổi — form liên hệ

Đây là đường duy nhất tạo ra doanh thu, nên nó cần nhiều lớp bảo vệ hơn phần còn lại của site.

```mermaid
sequenceDiagram
    autonumber
    participant U as Người dùng
    participant C as Client Component
    participant SA as Server Action
    participant T as Turnstile API
    participant DB as Neon Postgres
    participant R as Resend
    participant IN as Hộp thư sales

    U->>C: Điền form + tick đồng ý xử lý dữ liệu
    C->>C: Validate phía client (Zod, cùng schema với server)
    C->>T: Lấy Turnstile token
    C->>SA: submit(formData + token)

    SA->>SA: Rate limit theo IP (5 req / 10 phút)
    alt Vượt giới hạn
        SA-->>C: 429 — "Vui lòng thử lại sau"
    end

    SA->>T: Verify token (server-side)
    alt Token sai
        SA-->>C: Lỗi xác thực
    end

    SA->>SA: Validate lại bằng Zod (nguồn sự thật)
    SA->>DB: INSERT INTO leads (...)
    Note over DB: Lưu TRƯỚC khi gửi mail —<br/>email hỏng không được làm mất lead
    SA->>R: Gửi mail thông báo nội bộ
    SA->>R: Gửi mail xác nhận cho khách
    R->>IN: Email có đủ context
    SA-->>C: Thành công
    C->>U: Trang cảm ơn + GA4 event "lead_submit"
```

**Ba quyết định đáng chú ý:**
- **Ghi DB trước, gửi mail sau.** Resend lỗi thì vẫn còn lead trong DB. Ngược lại thì mất trắng.
- **Zod schema dùng chung** client ↔ server, khai một lần trong `lib/validation.ts`.
- **Định nghĩa lead qualified được ép ở tầng schema**: bắt buộc có tên công ty, mô tả nhu cầu ≥ 20 ký tự, và chọn ngân sách/timeline. Không ép ở đây thì KPI "lead qualified" trong kế hoạch không đo được.

---

## 7. Mô hình dữ liệu

Phase 1 chỉ cần **một bảng**. Đừng dựng schema cho tương lai chưa đến.

```mermaid
erDiagram
    LEADS {
        uuid id PK
        timestamptz created_at
        varchar locale "vi hoac en"
        varchar name
        varchar email
        varchar phone "nullable"
        varchar company
        text message
        varchar budget_range "nullable"
        varchar timeline "nullable"
        varchar source_page "trang phát sinh lead"
        varchar utm_source "nullable"
        varchar utm_campaign "nullable"
        boolean consent "đồng ý xử lý dữ liệu — bắt buộc"
        varchar status "new contacted qualified won lost"
        text internal_note "nullable"
    }
```

`utm_*` và `source_page` là thứ trả lời được câu hỏi "trang nào ra lead" — không có chúng thì không tối ưu được gì sau 3 tháng. `consent` là yêu cầu của Luật 91/2025/QH15, phải lưu lại bằng chứng đồng ý.

Phase 2 thêm các bảng do Payload tự sinh (`services`, `case_studies`, `posts`, `media`, `users`) trong **cùng một database**.

---

## 8. Tầng SEO

Tách riêng vì đây là hạ tầng, không phải tính năng của từng trang. Mọi trang gọi cùng một helper.

```mermaid
flowchart TB
    subgraph SEOL["src/lib/seo.ts — một nguồn sự thật"]
        BM["buildMetadata locale, translationKey, seo"]
        HL["buildHreflang()<br/>vi ↔ en ↔ x-default"]
        CA["buildCanonical() — tự tham chiếu"]
        LD["JSON-LD builders"]
    end

    P1["Trang chủ"] --> BM
    P2["Trang dịch vụ"] --> BM
    P3["Case study"] --> BM
    P4["Bài blog"] --> BM

    BM --> HL
    BM --> CA
    BM --> LD

    LD --> O["Organization + LocalBusiness → trang chủ"]
    LD --> S["Service → trang dịch vụ"]
    LD --> F["FAQPage → khối FAQ"]
    LD --> A["Article → blog"]
    LD --> B["BreadcrumbList → mọi trang"]

    SM["app/sitemap.ts"] --> CSRC["ContentSource.getAllSlugs()"]
    SM --> XH["namespace xhtml:link<br/>liệt kê bản dịch từng URL"]
```

**Kiểm tự động trong CI** (viết một lần, chạy mãi): canonical tự trỏ · mọi trang có OG image · sitemap không chứa URL 404 · **mọi file nội dung có `translationKey`** · `robots.txt` production không chứa `Disallow: /`.

Hai kiểm tra hreflang — đúng 3 thẻ mỗi URL, và đúng chiều hai chiều — viết sẵn nhưng **skip ở Phase 1** vì chỉ có một locale. Bật lên cùng lúc với `/en`.

---

## 9. Môi trường & CI/CD

```mermaid
flowchart LR
    DEV["Local<br/>pnpm dev + Turbopack"] -->|push branch| GH["GitHub"]
    GH --> PR["Pull Request"]

    subgraph CI["GitHub Actions"]
        L["typecheck + eslint"]
        BLD["next build"]
        LH["Lighthouse CI ≥ 90"]
        LC["link checker + SEO test"]
        TK["mọi MDX có translationKey"]
    end

    PR --> CI
    PR --> PV["Vercel Preview URL<br/>tự tạo mỗi PR"]
    CI -->|đạt| MG["Merge vào main"]
    CI -->|không đạt| BLK["Chặn merge"]
    MG --> PROD["Vercel Production"]
    PROD --> GSC["Ping Search Console"]
```

| Môi trường | Nhánh | Database | Ai xem được |
|---|---|---|---|
| Local | bất kỳ | Neon branch `dev` | Chỉ bạn |
| Preview | mọi PR | Neon branch `preview` | Có link là xem được — **`noindex`** |
| Production | `main` | Neon `main` | Công khai |

> Preview deploy phải trả `X-Robots-Tag: noindex`. Quên bước này thì Google index bản nháp và tạo nội dung trùng lặp — lỗi rất hay gặp với Vercel.

---

## 10. Bảo mật — ranh giới tin cậy

```mermaid
flowchart TB
    subgraph CLIENT["Client — vùng KHÔNG tin cậy"]
        JS["JS bundle · form input · Turnstile widget"]
    end

    subgraph EDGE["Edge — lớp chặn"]
        H["Security headers: CSP · HSTS · X-Frame-Options · Referrer-Policy"]
        RL["Rate limit"]
    end

    subgraph SERVER["Server — vùng tin cậy"]
        ENV["Secrets: RESEND_API_KEY · DATABASE_URL · TURNSTILE_SECRET"]
        VAL["Validate lại mọi input"]
    end

    CLIENT -->|mọi input đều bị nghi ngờ| EDGE --> SERVER
    SERVER -.->|chỉ trả HTML/JSON đã lọc| CLIENT
```

- Biến môi trường có tiền tố `NEXT_PUBLIC_` **là công khai** — chỉ dùng cho GA4 measurement ID và Turnstile site key.
- Không bao giờ tin validation phía client; server validate lại bằng chính schema đó.
- CSP khai trong `next.config.ts`. Phase 1 chỉ cần allowlist GA4 và Turnstile; thêm Cal.com khi nào nhúng nó.
- `.env.example` commit vào repo; `.env.local` thì không.

---

## 11. Đường nâng cấp Phase 2 — thêm Payload CMS

Kiến trúc trên được dựng để bước này **không cần viết lại gì**.

```mermaid
flowchart LR
    subgraph BEFORE["Phase 1"]
        A1["Trang"] --> A2["ContentSource"] --> A3["MdxContentSource"] --> A4["File .mdx"]
    end

    subgraph AFTER["Phase 2"]
        B1["Trang<br/>KHÔNG ĐỔI"] --> B2["ContentSource<br/>KHÔNG ĐỔI"] --> B3["PayloadContentSource<br/>MỚI"] --> B4[("Postgres")]
        B5["/admin<br/>Payload panel"] --> B4
        B6["Script migrate<br/>MDX → Payload"] -.chạy 1 lần.-> B4
    end

    BEFORE ==>|"đổi 1 dòng trong lib/content/index.ts"| AFTER
```

**Điều kiện kích hoạt Phase 2:** có người viết nội dung không dùng Git. Không phải "khi rảnh". Trước thời điểm đó, MDX rẻ hơn và an toàn hơn về mọi mặt.

**Bốn thứ phải làm đúng từ Phase 1 để bước này rẻ:** (1) tên trường frontmatter = tên trường Payload; (2) mọi trang đọc qua `ContentSource`; (3) `translationKey` có sẵn trên mọi nội dung; (4) ảnh đặt trong `public/` theo cấu trúc thư mục ổn định.

---

## 12. Việc cần chốt trước khi viết dòng code đầu tiên

- [ ] Bốn dịch vụ đã chốt ở `KE-HOACH-DU-AN.md` §3.1 → quyết định slug VI và `translationKey` cho từng cái
- [ ] Khai `routing.ts` với bảng ánh xạ slug ở mục 4
- [ ] Viết `src/lib/content/types.ts` (interface) **trước** khi viết implementation
- [ ] Viết `src/lib/validation.ts` với Zod schema của lead — ép luôn định nghĩa "qualified"
- [ ] Tạo `.env.example` với đủ tên biến, giá trị rỗng
- [ ] Dựng `next.config.ts` với security headers ngay từ commit đầu (thêm sau sẽ vỡ CSP)

---

## Phụ lục — quyết định kiến trúc và lý do

| Quyết định | Phương án loại bỏ | Lý do |
|---|---|---|
| Server Action thay REST API cho form | `/api/contact` | Ít code hơn, không lộ endpoint công khai, type-safe đầu-cuối |
| Ghi DB trước rồi mới gửi mail | Chỉ gửi mail | Email hỏng không được làm mất lead |
| `ContentSource` interface ngay Phase 1 | Đọc MDX trực tiếp trong page | Tránh viết lại toàn bộ khi lên CMS |
| `translationKey` trên mọi nội dung | Ghép theo slug | Slug bản địa hóa khác nhau, không ghép được |
| Không auto-redirect theo IP | Middleware geo-redirect | Googlebot crawl từ IP Mỹ → bản VI không được index |
| Một bảng `leads` duy nhất | Schema CRM đầy đủ | Chưa biết cần field gì; thêm sau rẻ hơn xoá đi |
| Preview deploy `noindex` | Để mặc định | Tránh Google index bản nháp gây trùng lặp nội dung |
| **ADR-09** · Phase 1 chỉ tiếng Việt, giữ nguyên hạ tầng i18n | (a) song ngữ đầy đủ như kế hoạch ban đầu; (b) rút gọn EN còn 3–4 trang; (c) bỏ luôn cả hạ tầng i18n | Định vị chốt ngày 27/07/2026 là DN vừa và nhỏ **trong nước**; nội dung EN không phục vụ ai ở Phase 1 và tốn ~40% công viết cho một người làm part-time. Loại (c) vì bỏ prefix `/vi` rồi thêm lại sau là đổi cấu trúc URL sau khi đã có thứ hạng — mất hết. Giữ prefix và `translationKey` nên thêm `/en` ở Phase 2 chỉ là thêm file nội dung. **Hệ quả:** cổng chất lượng CI đổi từ "đủ cặp bản dịch" sang "có `translationKey`"; hai kiểm tra hreflang skip cho tới khi có `/en`. |
| **ADR-11** · CSP không dùng nonce, chấp nhận `'unsafe-inline'` cho script | CSP có nonce sinh trong proxy | Nonce **bắt buộc dynamic rendering** (tài liệu Next.js nói thẳng điều này), mà "tĩnh mặc định" là ràng buộc cứng số 4 và là thứ giữ Lighthouse ≥ 90 với chi phí ≈ 0. Đánh đổi: script-src yếu đi. Bù lại bằng các directive còn lại vẫn siết chặt (`object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`) và bằng việc site gần như không có input động. Xem lại quyết định này nếu sau có khu vực đăng nhập. |
| **ADR-12** · Ngân sách first-load nâng từ 150 KB lên **175 KB gzip** | (a) giữ 150 KB; (b) bỏ ngân sách | Đo thực tế ngày 28/07/2026 trên Next 16.2.6 + React 19.2: một trang **rỗng** đã tốn 142,7 KB gzip. 150 KB nằm dưới sàn framework nên là cổng không thể qua — cổng như vậy sẽ bị tắt đi sau vài lần đỏ, tức là mất luôn tác dụng. 175 KB để lại ~32 KB cho code của mình, đủ chật để vẫn chặn được thứ đáng chặn (framer-motion, hls.js, thư viện chart). Trang chủ Sprint 0 đang ở 157,6 KB. Loại (b) vì bỏ ngân sách là cách chắc chắn nhất để trang chủ phình dần mà không ai nhận ra. |
| **ADR-15** · Bỏ hẳn lớp sương Midnight Mist, Prism là nền hero, scrim thay chỗ sương | (a) giữ sương chồng lên Prism; (b) bỏ sương và không thay gì cả | Chủ dự án chọn ngày 28/07/2026. Loại (b) là lựa chọn nguy hiểm thật sự chứ không phải chuyện thẩm mỹ: Prism là trường màu **động, đổi theo pixel và theo frame**, không còn nền cố định nào để bảo đảm tương phản — chữ sẽ trôi nổi giữa AA và fail tùy khoảnh khắc. `design.md` §6 vốn đã nói sương đang gánh vai trò scrim, nên bỏ sương thì phải trả scrim về. Scrim dùng gradient: đậm 72% ở tâm nơi có chữ, nhạt 40% ở rìa để Prism còn nhìn thấy được. **Hệ quả:** cơ sở tính tương phản đổi từ composite sương `#474F7A` sang "pixel sáng nhất Prism dưới scrim"; periwinkle `#C3C5FF` vẫn giữ (5,7:1 ở vùng tâm), `--ink-72` vẫn là sàn chữ phụ trong hero. |
| **ADR-16** · Ngân sách tách làm hai: 175 KB chặn hydrate + 240 KB tổng | (a) một con số duy nhất nâng lên 240 KB; (b) giữ 175 KB một con số | Chủ dự án muốn thêm hiệu ứng motion ngày 28/07/2026. Loại (a) vì nó cho phép nhét 240 KB thẳng vào first-load — đúng thứ giết LCP mà ngân sách sinh ra để ngăn. Tách hai con số giữ được cả hai mục tiêu: trang vẫn vẽ nhanh, mà vẫn có ~66 KB chỗ cho hiệu ứng miễn là chúng nạp sau lượt vẽ đầu. Prism đã chứng minh mô hình này chạy được: 15,2 KB nằm hoàn toàn ngoài đường LCP. |
| **ADR-14** · Thêm Prism (WebGL/ogl) làm lớp nền hero, đặt DƯỚI sương, nạp động sau khi vẽ xong | (a) giữ nguyên chỉ có sương CSS; (b) đặt Prism THAY sương; (c) nạp Prism đồng bộ cùng trang | Chủ dự án chọn ngày 28/07/2026 sau khi đã được nêu chi phí. Đặt dưới sương chứ không thay sương vì đó đúng là chỗ `design.md` §6 dành cho video nền: sương ở trên làm scrim, kéo màu Prism về phía `#474F7A`, nên **toàn bộ thang ink và accent đã kiểm tương phản vẫn còn đúng** và cả trang vẫn chỉ có một vệt sáng. Loại (c) vì WebGL sẽ chen vào đường LCP; nạp động `ssr: false` sau `requestIdleCallback` giữ first-load ở 158,7 KB. Đo thực tế: ogl tree-shake xuống **15,2 KB gzip** (Prism chỉ dùng Renderer/Triangle/Program/Mesh), không phải ~50 KB như ước lượng ban đầu — tổng tải về khi bật WebGL là 173,9 KB, vẫn dưới hạn mức 175 KB. Không tải WebGL khi `prefers-reduced-motion: reduce`, khi `saveData`, hoặc khi thiết bị không có WebGL. |
| **ADR-13** · Ứng dụng nằm trong thư mục con `next-app/`, tài liệu ở gốc repo | Đưa app ra thẳng gốc như §5.3 kế hoạch vẽ | Thư mục đã được tạo sẵn theo cách này. Tách tài liệu (gốc) khỏi mã nguồn (`next-app/`) không gây hại: Vercel chỉ cần đặt Root Directory = `next-app`. Bên trong `next-app/` vẫn giữ đúng `src/` như kiến trúc quy định, nên mọi zone ESLint và mọi đường dẫn trong tài liệu này vẫn đúng nguyên văn. |
| **ADR-10** · Dịch vụ Phase 1 chỉ mảng web, mobile app chờ dự án thật | Liệt kê mobile ngay để trông đầy đủ hơn | Việc đầu tiên khách nghiêm túc làm trên trang dịch vụ là bấm xem case study. Một dịch vụ không có gì đứng sau làm họ nghi ngờ luôn những dịch vụ có. Mobile lên site đúng tuần bàn giao dự án mobile đầu tiên. Thêm sau chỉ là thêm file MDX với cặp slug/`translationKey` mới — không đụng cấu trúc URL. |
