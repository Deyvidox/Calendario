import React, { useMemo } from 'react';

export function SnowfallBackdrop() {
  const particles = useMemo(() => {
    return Array.from({ length: 42 }, (_, index) => {
      const left = ((index * 31) % 98) + 1;
      const isSnowflakeIcon = index % 6 === 0;
      const isRosyDot = index % 5 === 2;
      const size = isSnowflakeIcon ? 12 + (index % 3) * 3 : 4 + (index % 5) * 2.2;
      const duration = 11 + (index % 7) * 2.6;
      const delay = -(index * 0.95);

      return {
        id: index,
        left: `${left}%`,
        size,
        duration: `${duration}s`,
        delay: `${delay}s`,
        isSnowflakeIcon,
        isRosyDot,
      };
    });
  }, []);

  return (
    <div className="snowfall-backdrop" aria-hidden="true">
      {/* Patrón sutil de puntitos blancos nevados de fondo */}
      <div className="snow-polka-layer" />

      <div className="ambient-glow ambient-glow--top" />
      <div className="ambient-glow ambient-glow--left" />
      <div className="ambient-glow ambient-glow--right" />
      <div className="ambient-glow ambient-glow--pine" />

      {particles.map((p) =>
        p.isSnowflakeIcon ? (
          <span
            key={p.id}
            className="floating-christmas-flake"
            style={{
              left: p.left,
              fontSize: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          >
            ❄
          </span>
        ) : (
          <span
            key={p.id}
            className={`floating-flake ${p.isRosyDot ? 'floating-flake--rose' : ''}`}
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        )
      )}
    </div>
  );
}
