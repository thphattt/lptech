import { createNavigation } from "next-intl/navigation"

import { routing } from "./routing"

/**
 * Luật 2: mọi điều hướng đi qua đây, không dùng `next/link` trực tiếp.
 * Bản bọc này dịch route nội bộ ("/services") sang URL thật ("/vi/dich-vu").
 * Dùng thẳng next/link sẽ ra đường dẫn sai mà không có cảnh báo nào.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing)
