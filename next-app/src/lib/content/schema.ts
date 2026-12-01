import { z } from "zod"

/**
 * Kiểm frontmatter ngay lúc build.
 *
 * Đây là chỗ cổng chất lượng "mọi file MDX phải có translationKey" được thi
 * hành thật sự: thiếu trường, `next build` hỏng kèm tên file. Không cần thêm
 * một bước CI riêng, và không có đường nào lọt.
 */

const seoSchema = z
  .object({
    metaTitle: z.string().max(70).optional(),
    metaDescription: z.string().max(180).optional(),
    ogImage: z.string().optional(),
  })
  .optional()

const faqSchema = z
  .array(z.object({ q: z.string(), a: z.string() }))
  .optional()

/** Trường chung của mọi loại nội dung. */
const baseSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "slug chỉ được gồm chữ thường, số và dấu gạch ngang",
    ),
  translationKey: z
    .string()
    .min(1, "thiếu translationKey — xem KIEN-TRUC-HE-THONG.md mục 3"),
  excerpt: z.string().min(1),
  seo: seoSchema,
  publishedAt: z.coerce.date(),
  draft: z.boolean().default(false),
})

export const serviceFrontmatterSchema = baseSchema.extend({
  order: z.number().int(),
  featured: z.boolean().default(false),
  priceFrom: z.string().optional(),
  duration: z.string().optional(),
  faq: faqSchema,
})

export const caseStudyFrontmatterSchema = baseSchema.extend({
  client: z.string().min(1),
  industry: z.string().min(1),
  metric: z.string().min(1),
  relatedServices: z.array(z.string()).optional(),
})

export const postFrontmatterSchema = baseSchema.extend({
  tags: z.array(z.string()).optional(),
  readingMinutes: z.number().int().positive().optional(),
})
