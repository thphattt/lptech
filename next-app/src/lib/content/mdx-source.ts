import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import type { ZodType } from "zod"

import {
  caseStudyFrontmatterSchema,
  postFrontmatterSchema,
  serviceFrontmatterSchema,
} from "./schema"
import type {
  CaseStudy,
  ContentSource,
  ContentType,
  Post,
  Service,
  SlugRef,
} from "./types"

/**
 * Đọc nội dung từ `content/**.mdx` trong repo — implementation cho Phase 1.
 *
 * Chỉ chạy lúc build (mọi trang marketing đều tĩnh), nên đọc đĩa ở đây không
 * ảnh hưởng gì tới thời gian phản hồi của người dùng.
 *
 * Phase 2 thay bằng PayloadContentSource — đổi một dòng trong index.ts, không
 * trang nào phải sửa.
 */

const CONTENT_ROOT = path.join(process.cwd(), "content")

/** Thư mục trống là hợp lệ (chưa viết case study nào), không phải lỗi. */
async function listMdxFiles(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir)
    return entries.filter((name) => name.endsWith(".mdx"))
  } catch {
    return []
  }
}

async function readEntries<T>(
  type: ContentType,
  locale: string,
  schema: ZodType<T>,
): Promise<Array<T & { body: string }>> {
  const dir = path.join(CONTENT_ROOT, type, locale)
  const files = await listMdxFiles(dir)

  const entries = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(dir, file), "utf8")
      const { data, content } = matter(raw)

      const parsed = schema.safeParse(data)
      if (!parsed.success) {
        // Dừng build kèm đường dẫn — sửa nhanh hơn nhiều so với việc phát hiện
        // ra khi trang đã lên production và hreflang thì sai.
        throw new Error(
          `Frontmatter hỏng ở ${type}/${locale}/${file}:\n` +
            parsed.error.issues
              .map((issue) => `  · ${issue.path.join(".") || "(gốc)"}: ${issue.message}`)
              .join("\n"),
        )
      }

      return { ...parsed.data, body: content }
    }),
  )

  // Bản nháp chỉ hiện khi chạy local.
  const isProduction = process.env.NODE_ENV === "production"
  return entries.filter(
    (entry) => !isProduction || !(entry as { draft?: boolean }).draft,
  )
}

/** Ngày trong frontmatter được Zod chuyển thành Date — trang cần chuỗi. */
function toEntry<T extends { publishedAt: Date }>(entry: T) {
  return { ...entry, publishedAt: entry.publishedAt.toISOString() }
}

export class MdxContentSource implements ContentSource {
  async listServices(locale: string): Promise<Service[]> {
    const entries = await readEntries(
      "services",
      locale,
      serviceFrontmatterSchema,
    )
    return entries
      .map(toEntry)
      .sort((a, b) => a.order - b.order) as Service[]
  }

  async getService(locale: string, slug: string): Promise<Service | null> {
    const services = await this.listServices(locale)
    return services.find((service) => service.slug === slug) ?? null
  }

  async listCaseStudies(
    locale: string,
    industry?: string,
  ): Promise<CaseStudy[]> {
    const entries = await readEntries(
      "case-studies",
      locale,
      caseStudyFrontmatterSchema,
    )
    const all = entries.map(toEntry) as CaseStudy[]
    return industry
      ? all.filter((item) => item.industry === industry)
      : all
  }

  async getCaseStudy(locale: string, slug: string): Promise<CaseStudy | null> {
    const all = await this.listCaseStudies(locale)
    return all.find((item) => item.slug === slug) ?? null
  }

  async listPosts(locale: string, page?: number): Promise<Post[]> {
    const entries = await readEntries("blog", locale, postFrontmatterSchema)
    const all = (entries.map(toEntry) as Post[]).sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt),
    )

    if (page === undefined) return all
    const PER_PAGE = 10
    return all.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  }

  async getPost(locale: string, slug: string): Promise<Post | null> {
    const all = await this.listPosts(locale)
    return all.find((post) => post.slug === slug) ?? null
  }

  async getAllSlugs(type: ContentType, locale: string): Promise<SlugRef[]> {
    const byType = {
      services: () => this.listServices(locale),
      "case-studies": () => this.listCaseStudies(locale),
      blog: () => this.listPosts(locale),
    }

    const entries = await byType[type]()
    return entries.map(({ slug, translationKey, publishedAt }) => ({
      slug,
      translationKey,
      publishedAt,
    }))
  }
}
