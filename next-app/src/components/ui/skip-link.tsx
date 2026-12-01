/**
 * Link bỏ qua nav, hiện ra khi nhận tiêu điểm bàn phím.
 *
 * Không có nó, người dùng bàn phím và trình đọc màn hình phải Tab qua toàn bộ
 * link trên nav ở MỌI trang trước khi tới nội dung. Đây là mục bắt buộc trong
 * checklist a11y của Sprint 5, và Lighthouse chấm nó.
 *
 * Dùng thẻ <a> thường chứ không phải Link của next-intl: đích là một mảnh neo
 * trong chính trang hiện tại, không phải một route cần dịch slug.
 */
export function SkipLink({ label, href = "#noi-dung" }: { label: string; href?: string }) {
  return (
    <a
      href={href}
      className="focus-visible:bg-background focus-visible:text-ink-100 focus-visible:border-line-hero sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:rounded-full focus-visible:border focus-visible:px-5 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium"
    >
      {label}
    </a>
  )
}
