"use client"

import { useEffect, useState, type ReactNode } from "react"

/** Cuộn quá ngần này thì nav co lại thành pill. */
const CONDENSE_AT_PX = 80

/**
 * Vỏ nav: giữ trạng thái cuộn, đổi class, hết.
 *
 * Nội dung nav (logo, link, chữ đã dịch) được truyền vào qua `children` nên nó
 * VẪN LÀ server component — không có chuỗi nào phải gửi xuống client chỉ vì
 * cái vỏ này cần 'use client'.
 */
export function StickyNavShell({ children }: { children: ReactNode }) {
  const [condensed, setCondensed] = useState(false)

  useEffect(() => {
    let frame = 0

    function update() {
      frame = 0
      // React tự bỏ qua khi giá trị không đổi, nên gọi mỗi frame cũng không
      // sinh render thừa.
      setCondensed(window.scrollY > CONDENSE_AT_PX)
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    // Chạy một lần lúc gắn: người dùng tải lại trang khi đang ở giữa trang thì
    // nav phải ở đúng dạng pill ngay, không đợi cuộn thêm.
    update()

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className={`nav-bar anim-nav${condensed ? " is-condensed" : ""}`}>
      {children}
    </nav>
  )
}
