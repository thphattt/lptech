import createMiddleware from "next-intl/middleware"

import { routing } from "@/i18n/routing"

/**
 * Next.js 16 đổi tên `middleware.ts` thành `proxy.ts`. Nội dung vẫn là
 * middleware của next-intl — nó gắn prefix locale và dịch đường dẫn bản địa hóa.
 *
 * Proxy KHÔNG làm trang thành dynamic: trang vẫn được render tĩnh lúc build.
 */
export default createMiddleware(routing)

export const config = {
  // Bỏ qua API, file tĩnh của Next và mọi đường dẫn có phần mở rộng.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
}
