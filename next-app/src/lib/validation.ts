import { z } from "zod"

/**
 * Schema lead — dùng chung client ↔ server. Server LUÔN validate lại bằng chính
 * schema này; không bao giờ tin validation phía client.
 *
 * Định nghĩa "lead qualified" của kế hoạch được ép ngay ở đây: tên công ty thật
 * + mô tả nhu cầu ≥ 1 câu + ngân sách hoặc timeline. Không ép ở tầng schema thì
 * KPI "10–15 lead qualified/tháng" không đo được, chỉ đếm được spam.
 */

export const BUDGET_RANGES = [
  "duoi-30-trieu",
  "30-100-trieu",
  "100-300-trieu",
  "tren-300-trieu",
  "chua-ro",
] as const

export const TIMELINES = [
  "cang-som-cang-tot",
  "1-3-thang",
  "3-6-thang",
  "dang-tim-hieu",
] as const

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ tên")
    .max(100, "Họ tên quá dài"),

  email: z.email("Email chưa đúng định dạng").max(160),

  // Đối tượng này gọi điện nhiều hơn gửi mail, nhưng không ép nhập.
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s().-]{8,20}$/, "Số điện thoại chưa đúng")
    .optional()
    .or(z.literal("")),

  company: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên công ty")
    .max(140),

  message: z
    .string()
    .trim()
    .min(20, "Mô tả giúp chúng tôi ít nhất một câu về việc bạn cần")
    .max(4000),

  budgetRange: z.enum(BUDGET_RANGES).optional(),
  timeline: z.enum(TIMELINES).optional(),

  /** Trang phát sinh lead — không có nó thì không biết trang nào ra khách. */
  sourcePage: z.string().max(300).default("/"),
  utmSource: z.string().max(140).optional(),
  utmCampaign: z.string().max(140).optional(),

  /**
   * Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15: đồng ý phải rõ ràng, checkbox
   * KHÔNG tick sẵn, và phải lưu được bằng chứng đồng ý. `literal(true)` nghĩa là
   * form không gửi được nếu người dùng chưa tự tick.
   */
  consent: z.literal(true, {
    message: "Cần đồng ý cho phép xử lý thông tin để chúng tôi liên hệ lại",
  }),
})

export type LeadInput = z.input<typeof leadSchema>
export type Lead = z.output<typeof leadSchema>

/**
 * Lead có đủ điều kiện tính vào KPI hay không. Tách khỏi schema vì đây là câu
 * hỏi kinh doanh, không phải ràng buộc nhập liệu.
 */
export function isQualified(lead: Lead): boolean {
  return (
    lead.company.length >= 2 &&
    lead.message.length >= 20 &&
    Boolean(lead.budgetRange ?? lead.timeline)
  )
}
