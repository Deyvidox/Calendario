import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ChristmasWreathSvg } from './RomanticMotifs';
import { Heart } from 'lucide-react';

const FAIRY_LIGHTS = [
  { id: 1, left: '12%', top: '16px', color: 'rose' },
  { id: 2, left: '26%', top: '7px', color: 'snow' },
  { id: 3, left: '42%', top: '3px', color: 'rose' },
  { id: 4, left: '58%', top: '3px', color: 'warm' },
  { id: 5, left: '74%', top: '7px', color: 'snow' },
  { id: 6, left: '88%', top: '16px', color: 'rose' },
];

export function WelcomeDoor({ config, onEnter }) {
  const [doorStage, setDoorStage] = useState('closed');

  const snowAndStars = useMemo(() => {
    return Array.from({ length: 40 }, (_, idx) => {
      const left = ((idx * 29) % 98) + 1;
      const isStar = idx % 4 === 0;
      const size = isStar ? 6 + (idx % 3) * 2 : 3.5 + (idx % 4) * 2;
      const duration = 11 + (idx % 7) * 2.5;
      const delay = -(idx * 0.9);
      return { id: idx, left: `${left}%`, isStar, size, duration: `${duration}s`, delay: `${delay}s` };
    });
  }, []);

  const handleOpenDoor = () => {
    if (doorStage !== 'closed') return;
    setDoorStage('opening');
    window.setTimeout(() => onEnter(), 1150);
  };

  return (
    <section
      className={`welcome-stage ${doorStage === 'opening' ? 'is-opening' : ''}`}
      aria-label="Bienvenida al calendario de adviento"
    >
      <div className="welcome-particles" aria-hidden="true">
        <div className="welcome-glow welcome-glow--top" />
        <div className="welcome-glow welcome-glow--center" />
        <div className="welcome-glow welcome-glow--bottom" />
        {snowAndStars.map((p) => (
          <span
            key={p.id}
            className={`welcome-particle ${p.isStar ? 'welcome-particle--star' : 'welcome-particle--snow'}`}
            style={{ left: p.left, width: `${p.size}px`, height: `${p.size}px`, animationDuration: p.duration, animationDelay: p.delay }}
          />
        ))}
      </div>

      <div className="welcome-portal-bloom" aria-hidden="true" />

      <div className="welcome-content">
        <div className="welcome-eyebrow">
          <Sparkles size={13} />
          <span>{config.welcomeEyebrow}</span>
          <Sparkles size={13} />
        </div>

        <h1 className="welcome-title">{config.welcomeTitle}</h1>
        <p className="welcome-message">{config.welcomeMessage}</p>

        <div className="welcome-door-showcase">
          <div className="welcome-door-aura" aria-hidden="true" />
          <div
            className="welcome-door-frame"
            role="button"
            tabIndex={0}
            onClick={handleOpenDoor}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleOpenDoor(); } }}
            aria-label={`Toca la puerta para entrar al calendario de ${config.recipientName}`}
          >
            <div className="door-fairy-strand" aria-hidden="true">
              <svg viewBox="0 0 220 34" className="door-fairy-wire" fill="none">
                <path d="M6 26 Q 110 -4 214 26" stroke="rgba(255, 224, 230, 0.58)" strokeWidth="1.6" />
              </svg>
              {FAIRY_LIGHTS.map((bulb) => (
                <span key={bulb.id} className={`door-fairy-bulb door-fairy-bulb--${bulb.color}`} style={{ left: bulb.left, top: bulb.top }} />
              ))}
            </div>

            <div className="welcome-door-interior" aria-hidden="true">
              <div className="interior-sunbeam" />
              <div className="interior-sparkles">
                <Sparkles size={22} />
                <Heart size={18} fill="currentColor" />
                <Sparkles size={16} />
              </div>
            </div>

            <div className="welcome-door-leaf">
              <span className="door-leaf-bevel" aria-hidden="true" />
              <div className="door-panel-top">
                <ChristmasWreathSvg className="door-wreath-svg" />
              </div>
              <div className="door-nameplate" aria-hidden="true">
                <Heart size={10} fill="currentColor" />
                <span>{config.recipientName}</span>
                <Heart size={10} fill="currentColor" />
              </div>
              <div className="door-panels-bottom" aria-hidden="true">
                <span className="door-molded-box" />
                <span className="door-molded-box" />
              </div>
              <span className="door-brass-handle" aria-hidden="true">
                <span className="door-brass-plate" />
                <span className="door-brass-knob" />
              </span>
            </div>
            <div className="welcome-door-sill" aria-hidden="true" />
          </div>
        </div>

        <p className="welcome-hint-text" aria-hidden="true">
          <Sparkles size={13} />
          <span>{doorStage === 'opening' ? 'Abriendo tu sorpresa...' : config.welcomeHint}</span>
          <Sparkles size={13} />
        </p>

        <p className="welcome-author-chip">{config.welcomeAuthorNote}</p>
      </div>
    </section>
  );
}
