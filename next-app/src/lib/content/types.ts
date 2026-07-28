/**
 * Hợp đồng nội dung — đường nối DUY NHẤT giữa trang và nguồn nội dung.
 *
 * Không trang nào được `fs.readFile` hay `fetch` nội dung trực tiếp. Đây là thứ
 * giữ cho việc lên Payload CMS ở Phase 2 chỉ tốn một dòng trong `index.ts`:
 * đổi `new MdxContentSource()` thành `new PayloadContentSource()`.
 *
 * Tên trường dưới đây = tên trường trong Payload sau này. Đặt lệch bây giờ nghĩa
 * là phải viết script chuyển đổi lúc migrate.
 */

export type ContentType = "services" | "case-studies" | "blog"

export type SeoFields = {
  metaTitle?: string
  metaDescription?: string
  ogImage?: string
}

export type FaqItem = {
  q: string
  a: string
}

/** Trường chung của mọi loại nội dung. */
export type ContentEntry = {
  title: string
  slug: string
  /**
   * Nối bản VI ↔ EN. BẮT BUỘC kể cả khi Phase 1 chỉ có một ngôn ngữ.
   * Slug hai bản khác nhau nên không ghép được bằng slug. Thiếu trường này thì
   * lúc thêm /en phải sửa lại toàn bộ frontmatter đã viết — CI chặn merge.
   */
  translationKey: string
  excerpt: string
  seo?: SeoFields
  publishedAt: string
  draft: boolean
  /** Thân bài MDX đã đọc, chưa render. */
  body: string
}

export type Service = ContentEntry & {
  /** Thứ tự hiển thị trong lưới dịch vụ. Web app custom đứng đầu — nó neo giá. */
  order: number
  /** Ô rộng gấp đôi trong lưới lệch trục. Đúng một dịch vụ được đặt true. */
  featured?: boolean
  priceFrom?: string
  duration?: string
  faq?: FaqItem[]
}

export type CaseStudy = ContentEntry & {
  client: string
  industry: string
  /** Con số kết quả, ví dụ "Giảm 40% thời gian xử lý đơn". Không bịa số. */
  metric: string
  /** translationKey của các dịch vụ liên quan. */
  relatedServices?: string[]
}

export type Post = ContentEntry & {
  tags?: string[]
  readingMinutes?: number
}

export type SlugRef = {
  slug: string
  translationKey: string
  publishedAt: string
}

/**
 * Mọi implementation phải bỏ qua `draft: true` khi NODE_ENV là production.
 */
export interface ContentSource {
  listServices(locale: string): Promise<Service[]>
  getService(locale: string, slug: string): Promise<Service | null>

  listCaseStudies(locale: string, industry?: string): Promise<CaseStudy[]>
  getCaseStudy(locale: string, slug: string): Promise<CaseStudy | null>

  listPosts(locale: string, page?: number): Promise<Post[]>
  getPost(locale: string, slug: string): Promise<Post | null>

  /** Dùng cho `generateStaticParams` và `sitemap.ts`. */
  getAllSlugs(type: ContentType, locale: string): Promise<SlugRef[]>
}
