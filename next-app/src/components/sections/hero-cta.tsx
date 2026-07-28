"use client"

import { useCallback, useEffect, useRef, useState } from "react"

const TYPEWRITER_STEP_MS = 60
const RESET_AFTER_MS = 4000

type Props = {
  label: string
  emailLabel: string
  placeholder: string
  submittedPlaceholder: string
  submitLabel: string
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/**
 * CTA biến hình: nút → ô email. Placeholder gõ từng ký tự 60ms, icon đổi sang
 * dấu check khi gửi.
 *
 * Ba đường thu về lại nút: gửi xong (sau 4 giây) · bấm ra ngoài · bấm Esc.
 *
 * Đây là component lá duy nhất cần 'use client' trong hero.
 *
 * TODO (Sprint 4): sau khi nhập email, chuyển sang /bao-gia với email điền sẵn.
 * Đọc email ở phía client (không dùng searchParams trong trang) để /bao-gia
 * vẫn là route tĩnh.
 */
export function HeroCta({
  label,
  emailLabel,
  placeholder,
  submittedPlaceholder,
  submitLabel,
}: Props) {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState("")
  const [typed, setTyped] = useState("")

  const inputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const typeTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const refocusOnClose = useRef(false)

  const clearTimers = useCallback(() => {
    if (typeTimer.current) clearInterval(typeTimer.current)
    if (resetTimer.current) clearTimeout(resetTimer.current)
    typeTimer.current = null
    resetTimer.current = null
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  /**
   * Về lại nút. `refocus` chỉ bật khi người dùng bấm Esc — lúc đó tiêu điểm
   * phải quay về nút, nếu không người dùng bàn phím bị mất dấu con trỏ giữa
   * trang. Còn khi bấm ra ngoài thì tiêu điểm nên ở lại chỗ vừa bấm.
   *
   * Giá trị email được GIỮ LẠI: bấm nhầm ra ngoài mà mất chữ đang gõ dở là
   * một cái bực không cần thiết.
   */
  const close = useCallback(
    (refocus = false) => {
      clearTimers()
      refocusOnClose.current = refocus
      setOpen(false)
      setSubmitted(false)
      setTyped("")
    },
    [clearTimers],
  )

  // Bấm ra ngoài hoặc bấm Esc thì thu về nút.
  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null
      if (target && !formRef.current?.contains(target)) close()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close(true)
    }

    // pointerdown chứ không click: phản hồi tức thì, và không dính lại chính
    // cú click vừa mở form ra.
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, close])

  // Trả tiêu điểm về nút sau khi nó đã vào lại DOM.
  useEffect(() => {
    if (open || !refocusOnClose.current) return
    refocusOnClose.current = false
    buttonRef.current?.focus()
  }, [open])

  const typewrite = useCallback((text: string) => {
    if (typeTimer.current) clearInterval(typeTimer.current)

    if (prefersReducedMotion()) {
      setTyped(text)
      return
    }

    let index = 0
    setTyped("")
    typeTimer.current = setInterval(() => {
      index += 1
      setTyped(text.slice(0, index))
      if (index >= text.length && typeTimer.current) {
        clearInterval(typeTimer.current)
        typeTimer.current = null
      }
    }, TYPEWRITER_STEP_MS)
  }, [])

  function handleOpen() {
    setOpen(true)
    setSubmitted(false)
    typewrite(placeholder)
    // Focus sau khi ô input đã vào DOM.
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  function submit() {
    setSubmitted(true)
    setEmail("")
    typewrite(submittedPlaceholder)

    if (resetTimer.current) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => close(), RESET_AFTER_MS)
  }

  if (!open) {
    return (
      // Liquid glass giống nút "Nhận tư vấn" trên nav: viền là lớp ::before
      // gradient dùng mask-composite, không phải border phẳng. Vì .liquid-glass
      // đã tự đặt border: none và backdrop-filter blur 4px, ở đây KHÔNG được
      // thêm utility `border` hay `backdrop-blur-*` nữa — chúng chồng lên nhau
      // và làm viền dày lên một cách không đều.
      <button
        ref={buttonRef}
        type="button"
        onClick={handleOpen}
        className="anim-morph liquid-glass text-halo text-ink-100 rounded-full px-10 py-3 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-90 hover:cursor-pointer"
      >
        {label}
      </button>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
      className="anim-morph flex w-full max-w-85 items-center gap-2 rounded-full border bg-white/3 py-1.5 pr-1.5 pl-5 backdrop-blur-xs focus-within:border-accent"
      style={{ borderColor: "var(--line-hero-strong)" }}
    >
      <input
        ref={inputRef}
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={typed}
        aria-label={emailLabel}
        autoComplete="email"
        required
        className="text-ink-100 placeholder:text-ink-52 min-w-0 flex-1 border-0 bg-transparent py-1.5 text-sm focus:outline-none"
      />
      <button
        type="submit"
        aria-label={submitLabel}
        className="grid size-8.5 flex-none place-items-center rounded-full bg-white text-black transition-opacity hover:opacity-88 hover:cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-4"
        >
          {submitted ? (
            <path d="M20 6L9 17l-5-5" />
          ) : (
            <path d="M5 12h14M13 6l6 6-6 6" />
          )}
        </svg>
      </button>
    </form>
  )
}
