import React, { useRef, useState, useEffect } from 'react';

interface InteractiveCard3DProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
  cursorMode?: 'view' | 'drag';
}

export function InteractiveCard3D({
  children,
  className = '',
  onClick,
  maxTilt = 6,
  cursorMode = 'view',
}: InteractiveCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, opacity: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    setTilt({
      rotateX: -normY * maxTilt,
      rotateY: normX * maxTilt,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      opacity: 0.14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      opacity: 0,
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorMode}
      style={{ perspective: '1200px' }}
      className={`relative cursor-pointer transition-transform duration-300 ${className}`}
    >
      <div
        style={{
          transform: reducedMotion
            ? 'none'
            : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(8px)`,
          transition: 'transform 0.18s ease-out',
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full relative rounded-2xl overflow-hidden will-change-transform"
      >
        {children}

        {!reducedMotion && (
          <div
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(56, 189, 248, ${tilt.opacity}) 0%, rgba(99, 102, 241, ${tilt.opacity * 0.6}) 38%, transparent 72%)`,
              transition: 'opacity 0.25s ease',
            }}
            className="absolute inset-0 pointer-events-none z-20"
          />
        )}
      </div>
    </div>
  );
}
