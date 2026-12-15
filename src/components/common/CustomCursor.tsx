import React, { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'view' | 'drag'>('default');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    setActive(true);

    const pointer = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let seen = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!seen) {
        ring.x = pointer.x;
        ring.y = pointer.y;
        seen = true;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        if (target.closest('[data-cursor="drag"]')) {
          setCursorMode('drag');
        } else if (target.closest('[data-cursor="view"]')) {
          setCursorMode('view');
        } else if (target.closest('button, a, input, select, textarea, [role="button"]')) {
          setCursorMode('pointer');
        } else {
          setCursorMode('default');
        }
      }
    };

    const onLeave = () => {
      seen = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = () => {
      if (seen) {
        ring.x += (pointer.x - ring.x) * 0.22;
        ring.y += (pointer.y - ring.y) * 0.22;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden select-none" aria-hidden="true">
      <div
        ref={dotRef}
        className={`fixed rounded-full bg-[#38BDF8] transition-opacity duration-150 ${
          cursorMode === 'view' || cursorMode === 'drag' ? 'w-0 h-0 opacity-0' : 'w-1.5 h-1.5 opacity-90'
        }`}
      />

      <div
        ref={ringRef}
        style={{
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease',
        }}
        className={`fixed flex items-center justify-center rounded-full will-change-transform ${
          cursorMode === 'view'
            ? 'w-16 h-8 bg-[#2563EB] text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)] text-[11px] font-semibold tracking-wide'
            : cursorMode === 'drag'
            ? 'w-20 h-8 bg-[#6366F1] text-white shadow-[0_8px_24px_rgba(99,102,241,0.45)] text-[10px] font-semibold tracking-wider uppercase'
            : cursorMode === 'pointer'
            ? 'w-9 h-9 border border-[#38BDF8]/70 bg-[#2563EB]/10'
            : 'w-6 h-6 border border-slate-400/35 bg-transparent'
        }`}
      >
        {cursorMode === 'view' && <span>View</span>}
        {cursorMode === 'drag' && <span>3D Orbit</span>}
      </div>
    </div>
  );
}
