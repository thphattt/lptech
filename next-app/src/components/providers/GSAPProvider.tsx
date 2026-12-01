'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register core plugins only
gsap.registerPlugin(ScrollTrigger);

export default function GSAPProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // ---------------------------------------------------------
    // 1. LENIS SMOOTH SCROLL (Free, Performant, SSR-safe)
    // ---------------------------------------------------------
    const lenis = new Lenis({
      duration: 1.2,           // Thời gian ease (giây)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing "cubic-bezier(0.16, 1, 0.3, 1)" gần đúng
      syncTouch: true,         // Bật đồng bộ cuộn mượt trên thiết bị cảm ứng
      touchMultiplier: 2.0,    // Tốc độ cuộn touch
      infinite: false,         // Không cuộn vô tận
    });
    lenisRef.current = lenis;

    // Sync Lenis với GSAP ScrollTrigger
    function raf(time: number) {
      lenis.raf(time);
      // Quan trọng: Cập nhật ScrollTrigger sau khi Lenis scroll xong frame
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ---------------------------------------------------------
    // 2. GSAP DEFAULTS (Token từ design.md)
    // ---------------------------------------------------------
    gsap.defaults({
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)', // Token motion easing
      duration: 1.0,
    });

    ScrollTrigger.defaults({
      // scrub: 0.5, // Không set default scrub, set rõ ràng ở từng ST
    });

    // ---------------------------------------------------------
    // 3. HELPER: Expose scroll progress cho CSS Variables (Hero Prism, v.v.)
    // ---------------------------------------------------------
    const updateCssVars = () => {
      const scrollTop = lenis.scroll;
      const scrollHeight = lenis.limit;
      const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };
    lenis.on('scroll', updateCssVars);

    // ---------------------------------------------------------
    // 4. CLEANUP
    // ---------------------------------------------------------
    return () => {
      lenis.off('scroll', updateCssVars);
      lenis.destroy();
      // Kill all ScrollTriggers
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.globalTimeline.clear(); // Clear all tweens
    };
  }, []);

  // Lenis không cần wrapper #smooth-wrapper/#smooth-content như ScrollSmoother
  // Nó apply transform trực tiếp lên <html> hoặc <body> (mặc định)
  return <>{children}</>;
}