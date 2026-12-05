import { useEffect, useRef } from 'react';

/** Subtle non-interactive cursor-follow ambient light. Only for fine pointers
 * and users who have not requested reduced motion. Never intercepts clicks. */
export default function CursorGlow() {
  const element = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const glow = element.current;
    if (!glow) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let targetX = x;
    let targetY = y;
    let active = false;

    function updatePosition() {
      x += (targetX - x) * 0.13;
      y += (targetY - y) * 0.13;
      if (glow) glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - x) > 0.35 || Math.abs(targetY - y) > 0.35) {
        frame = window.requestAnimationFrame(updatePosition);
      } else {
        frame = 0;
      }
    }

    function handleMove(event: PointerEvent) {
      if ((event.pointerType !== 'mouse' && event.pointerType !== 'pen') ||
          !finePointer.matches || reducedMotion.matches) return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        active = true;
        x = targetX;
        y = targetY;
        glow?.classList.add('is-visible');
      }
      if (!frame) frame = window.requestAnimationFrame(updatePosition);
    }

    function hide() { glow?.classList.remove('is-visible'); active = false; }
    function updateMedia() { if (!finePointer.matches || reducedMotion.matches) hide(); }

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', hide);
    finePointer.addEventListener?.('change', updateMedia);
    reducedMotion.addEventListener?.('change', updateMedia);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', hide);
      finePointer.removeEventListener?.('change', updateMedia);
      reducedMotion.removeEventListener?.('change', updateMedia);
      if (frame) window.cancelAnimationFrame(frame);
      glow.classList.remove('is-visible');
    };
  }, []);

  return <div ref={element} className="legche-cursor-glow" aria-hidden="true" />;
}
