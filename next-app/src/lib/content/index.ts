import { MdxContentSource } from "./mdx-source"
import type { ContentSource } from "./types"

/**
 * Điểm đổi DUY NHẤT khi lên Phase 2.
 *
 * Thay `new MdxContentSource()` bằng `new PayloadContentSource()` là xong —
 * không trang nào phải sửa, vì không trang nào biết nội dung đến từ đâu.
 */
export const content: ContentSource = new MdxContentSource()

export type {
  CaseStudy,
  ContentSource,
  ContentType,
  Post,
  Service,
  SlugRef,
} from "./types"
