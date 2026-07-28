"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

/**
 * Prism nạp động, `ssr: false` — ogl (~50 KB gzip) nằm trong chunk riêng, KHÔNG
 * vào first-load. Trang vẫn vẽ xong hero bằng sương CSS trước, rồi WebGL mới
 * fade vào sau. Nhờ vậy LCP không phụ thuộc vào WebGL.
 */
const Prism = dynamic(() => import("@/components/ui/prism"), { ssr: false })

export function HeroBackdrop() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Tôn trọng lựa chọn của người dùng và của mạng: tắt chuyển động, hoặc
    // đang bật tiết kiệm dữ liệu, thì không tải WebGL. Sương đã đủ làm nền.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection
    if (connection?.saveData) return

    // Chờ qua lượt vẽ đầu tiên rồi mới nạp — không tranh băng thông với LCP.
    const idle =
      window.requestIdleCallback?.(() => setReady(true), { timeout: 2000 }) ??
      window.setTimeout(() => setReady(true), 600)

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number)
      else window.clearTimeout(idle as number)
    }
  }, [])

  if (!ready) return null

  return (
    <div className="prism-layer" aria-hidden="true">
      <Prism
        animationType="rotate"
        // Chậm và trầm: nền phải lùi lại sau chữ, không kéo mắt khỏi heading.
        timeScale={0.22}
        // Shader kết thúc bằng tanh4() — hàm bão hòa, đỉnh sáng đã chạm trần
        // 1.0. Nên tăng glow/bloom KHÔNG đẩy đỉnh cao hơn, nó chỉ kéo thêm
        // vùng lên gần đỉnh. Bảng tương phản trong design.md §6bis vốn đã tính
        // theo trường hợp xấu nhất là pixel trắng đặc, nên hai số này chỉnh tự
        // do. Thứ quyết định ngưỡng AA là --scrim-hero, không phải chúng.
        glow={1}
        bloom={1}
        noise={0.35}
        scale={3.6}
        height={3.5}
        baseWidth={5.5}
        colorFrequency={0.8}
        hueShift={-0.35}
        transparent
        // Ra khỏi màn hình thì dừng vòng lặp render — nếu không sẽ chạy 60fps
        // suốt thời gian người dùng đọc phần dưới trang.
        suspendWhenOffscreen
      />
    </div>
  )
}
