// lib/gsap-free-helpers.ts
import { gsap } from 'gsap';

/* ==========================================
   1. SPLIT TEXT (Free Alternative)
   Chia text thành <span class="word"> hoặc <span class="char">
   ========================================== */
export interface SplitTextResult {
  elements: HTMLElement[]; // words hoặc chars
  revert: () => void;
  container: HTMLElement;
}

export function splitText(
  element: HTMLElement,
  type: 'words' | 'chars' | 'lines' = 'words'
): SplitTextResult {
  const originalHTML = element.innerHTML;
  const text = element.textContent || '';
  element.innerHTML = ''; // Clear

  const words = text.split(/(\s+)/).filter((w) => w.length > 0); // Giữ khoảng trắng
  const nodes: HTMLElement[] = [];

  words.forEach((word) => {
    const isSpace = /^\s+$/.test(word);
    const wrapper = document.createElement('span');
    wrapper.className = `split-${type} ${isSpace ? 'whitespace' : ''}`;
    wrapper.style.display = 'inline-block'; // Quan trọng cho transform
    wrapper.style.willChange = 'transform, opacity';

    if (type === 'chars') {
      // Chia tiếp thành chars
      [...word].forEach((char) => {
        const c = document.createElement('span');
        c.className = 'split-char';
        c.style.display = 'inline-block';
        c.textContent = char;
        wrapper.appendChild(c);
        nodes.push(c);
      });
    } else {
      wrapper.textContent = word;
      nodes.push(wrapper);
    }
    element.appendChild(wrapper);
  });

  return {
    elements: nodes,
    container: element,
    revert: () => {
      element.innerHTML = originalHTML;
    },
  };
}

/* ==========================================
   2. DRAW SVG (Free Alternative cho DrawSVGPlugin)
   Animate stroke-dashoffset từ 0 -> length
   ========================================== */
export function drawSVG(
  path: SVGPathElement,
  progress: number, // 0 to 1
  length?: number
) {
  const len = length || path.getTotalLength();
  // Đảm bảo style được set inline để GSAP animate được
  gsap.set(path, {
    strokeDasharray: len,
    strokeDashoffset: len * (1 - progress),
  });
}

/* Tạo GSAP tween cho DrawSVG dùng trong ScrollTrigger scrub */
export function createDrawSVGTween(path: SVGPathElement) {
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

  return gsap.to(path, {
    strokeDashoffset: 0,
    ease: 'none',
    duration: 1, // duration trong scrub = ratio
  });
}

/* ==========================================
   3. MAGNETIC / QUICK TO HELPER
   Dùng gsap.quickTo cho 60fps mượt
   ========================================== */
export function createMagneticHover(
  target: HTMLElement,
  magneticEl: HTMLElement, // Element di chuyển (thường là border glow)
  options: { xVar?: string; yVar?: string; opacityVar?: string } = {}
) {
  const { xVar = '--mouse-x', yVar = '--mouse-y', opacityVar = '--border-opacity' } = options;

  const position = { x: 0, y: 0 };
  const xTo = gsap.quickTo(position, 'x', {
    duration: 0.4,
    ease: 'power3.out',
    onUpdate: () => magneticEl.style.setProperty(xVar, `${position.x}px`),
  });
  const yTo = gsap.quickTo(position, 'y', {
    duration: 0.4,
    ease: 'power3.out',
    onUpdate: () => magneticEl.style.setProperty(yVar, `${position.y}px`),
  });
  const opTo = gsap.quickTo(magneticEl.style, opacityVar, { duration: 0.3 });

  const enter = (e: MouseEvent) => {
    const rect = target.getBoundingClientRect();
    xTo(e.clientX - rect.left);
    yTo(e.clientY - rect.top);
    opTo(1);
  };
  const leave = () => opTo(0);

  target.addEventListener('mousemove', enter);
  target.addEventListener('mouseleave', leave);

  return () => {
    target.removeEventListener('mousemove', enter);
    target.removeEventListener('mouseleave', leave);
  };
}

/* ==========================================
   4. NUMBER TWEEN (Cho Pricing Price)
   Animate innerText số có dấu phẩy
   ========================================== */
export function tweenNumber(
  element: HTMLElement,
  endValue: number,
  options: { duration?: number; ease?: string; locale?: string } = {}
) {
  const { duration = 0.8, ease = 'power3.inOut', locale = 'vi-VN' } = options;
  const startValue = parseFloat(element.dataset.val || '0') || 0;

  const obj = { val: startValue };
  return gsap.to(obj, {
    val: endValue,
    duration,
    ease,
    onUpdate: () => {
      element.innerText = Math.round(obj.val).toLocaleString(locale);
      element.dataset.val = obj.val.toString();
    },
  });
}

/* ==========================================
   5. SCROLLTRIGGER MATCHMEDIA WRAPPER
   Tự động kill/revert khi resize breakpoint
   ========================================== */
export function createResponsiveST(
  ctx: gsap.Context,
  desktopQuery: string,
  desktopFn: () => void,
  mobileQuery: string,
  mobileFn: () => void
) {
  const mm = gsap.matchMedia();

  // Add to GSAP Context để cleanup tự động khi ctx.revert()
  ctx.add(() => mm.revert());

  mm.add(desktopQuery, desktopFn);
  mm.add(mobileQuery, mobileFn);
}