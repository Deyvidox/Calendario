import React from 'react';
import { Coffee, Heart, Mail, Sparkles, Star } from 'lucide-react';

export function WaxSealSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 6C36.8 6 40.3 8.9 44.4 9.7C48.8 10.6 53.3 13.7 54.6 18.2C55.9 22.4 58.3 26.2 57.8 30.8C57.3 35.1 56.1 39.6 53.7 43.3C51.2 47.1 48.2 51.3 43.8 53.1C39.6 54.9 35.5 57.6 30.9 57.2C26.3 56.8 22.1 55.2 18.2 52.8C14.1 50.3 10.2 46.8 8.7 42.2C7.2 37.7 5.7 33.1 6.4 28.4C7.1 23.8 9.2 19.6 12.1 16C15.1 12.3 18.9 9.3 23.4 8C26.2 7.2 29.1 6 32 6Z"
        fill="url(#waxGrad)"
      />
      <circle
        cx="32"
        cy="31.5"
        r="17"
        stroke="rgba(255, 240, 235, 0.42)"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <path
        d="M32 40.5C32 40.5 22.5 34.4 22.5 27.9C22.5 24.8 24.9 22.5 27.8 22.5C29.7 22.5 31.3 23.5 32 25C32.7 23.5 34.3 22.5 36.2 22.5C39.1 22.5 41.5 24.8 41.5 27.9C41.5 34.4 32 40.5 32 40.5Z"
        fill="#FFF3EE"
        fillOpacity="0.92"
      />
      <defs>
        <radialGradient
          id="waxGrad"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(24 20) rotate(50) scale(40)"
        >
          <stop stopColor="#D65A6F" />
          <stop offset="0.6" stopColor="#A9344B" />
          <stop offset="1" stopColor="#7C1E33" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function RibbonBowSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 42"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M30 20C21 8 8 6 7 15C6 23 19 25 30 21Z"
        fill="#D96B7E"
        stroke="#B5495D"
        strokeWidth="1.5"
      />
      <path
        d="M34 20C43 8 56 6 57 15C58 23 45 25 34 21Z"
        fill="#E57F90"
        stroke="#B5495D"
        strokeWidth="1.5"
      />
      <path d="M29 22L20 38L27 35L31 24Z" fill="#C9566B" />
      <path d="M35 22L44 38L37 35L33 24Z" fill="#B5495D" />
      <circle cx="32" cy="20" r="5" fill="#F29AA8" stroke="#B5495D" strokeWidth="1.5" />
    </svg>
  );
}

export function MistletoeSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 10C18 14 14 21 15 28C21 26 25 19 24 10Z"
        fill="#7E9F83"
        stroke="#5A7A5F"
        strokeWidth="1.4"
      />
      <path
        d="M25 10C31 14 35 21 34 28C28 26 24 19 25 10Z"
        fill="#93B498"
        stroke="#5A7A5F"
        strokeWidth="1.4"
      />
      <circle cx="21" cy="30" r="3.4" fill="#D4576B" />
      <circle cx="27.5" cy="30.5" r="3.4" fill="#E36E81" />
      <circle cx="24" cy="26" r="3" fill="#B83D52" />
    </svg>
  );
}

/**
 * Coronita navideña cute para la puerta roja de bienvenida.
 */
export function ChristmasWreathSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Aro base de pino */}
      <circle cx="60" cy="62" r="36" stroke="#1E4B35" strokeWidth="18" />
      <circle cx="60" cy="62" r="36" stroke="#2D6A4C" strokeWidth="12" strokeDasharray="10 6" />
      <circle cx="60" cy="62" r="37" stroke="#428562" strokeWidth="6" strokeDasharray="4 9" />

      {/* Destellos dorados suaves alrededor de la corona */}
      <circle cx="32" cy="40" r="3.2" fill="#F8DF9D" />
      <circle cx="88" cy="40" r="3.2" fill="#F8DF9D" />
      <circle cx="24" cy="64" r="2.8" fill="#F8DF9D" />
      <circle cx="96" cy="64" r="2.8" fill="#F8DF9D" />
      <circle cx="40" cy="91" r="3" fill="#F8DF9D" />
      <circle cx="80" cy="91" r="3" fill="#F8DF9D" />

      {/* Racimos de bayas rojas/rosadas */}
      <circle cx="36" cy="52" r="4" fill="#E86477" />
      <circle cx="41" cy="47" r="3.3" fill="#C93B52" />
      <circle cx="83" cy="54" r="4" fill="#E86477" />
      <circle cx="78" cy="49" r="3.3" fill="#C93B52" />
      <circle cx="60" cy="97" r="4.2" fill="#E86477" />
      <circle cx="54" cy="95" r="3.2" fill="#C93B52" />
      <circle cx="66" cy="95" r="3.2" fill="#C93B52" />

      {/* Moño tierno en la parte superior */}
      <path
        d="M57 25C46 13 33 13 34 22C35 30 48 30 57 26Z"
        fill="#F08A9B"
        stroke="#C54B62"
        strokeWidth="1.8"
      />
      <path
        d="M63 25C74 13 87 13 86 22C85 30 72 30 63 26Z"
        fill="#F7A1AF"
        stroke="#C54B62"
        strokeWidth="1.8"
      />
      <path d="M56 27L47 45L54 41L59 29Z" fill="#DF6B80" />
      <path d="M64 27L73 45L66 41L61 29Z" fill="#C54B62" />
      <circle cx="60" cy="25.5" r="5.5" fill="#FAD2D8" stroke="#C54B62" strokeWidth="1.8" />

      {/* Corazoncito dorado colgando al centro */}
      <path
        d="M60 72C60 72 50 65.8 50 59.3C50 56 52.5 53.5 55.6 53.5C57.6 53.5 59.3 54.6 60 56.2C60.7 54.6 62.4 53.5 64.4 53.5C67.5 53.5 70 56 70 59.3C70 65.8 60 72 60 72Z"
        fill="#F6D59B"
        stroke="#C6944E"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Ramita sutil de pino y muérdago para decorar cabeceras.
 */
export function FestiveSprigSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 28"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 16C18 15 26 11 32 6C38 11 46 15 58 16"
        stroke="#5E8466"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M18 14C14 8 18 4 24 9" fill="#7CA384" />
      <path d="M46 14C50 8 46 4 40 9" fill="#7CA384" />
      <circle cx="32" cy="14" r="3.3" fill="#D4576B" />
      <circle cx="28" cy="17.5" r="2.7" fill="#E67A8B" />
      <circle cx="36" cy="17.5" r="2.7" fill="#B83D52" />
    </svg>
  );
}

export function TwelveHeartSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Halo sutil exterior */}
      <path
        d="M24 41.5C24 41.5 7.5 31 7.5 18.8C7.5 13.4 11.7 9.5 16.8 9.5C20.1 9.5 22.8 11.2 24 13.6C25.2 11.2 27.9 9.5 31.2 9.5C36.3 9.5 40.5 13.4 40.5 18.8C40.5 31 24 41.5 24 41.5Z"
        stroke="#8C5872"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(166, 108, 134, 0.14)"
      />
      {/* Trazo interior geométrico */}
      <path
        d="M24 36.2C24 36.2 12 28.4 12 19.2C12 15.8 14.6 13.3 17.8 13.3C20.2 13.3 22.3 14.8 24 17.1C25.7 14.8 27.8 13.3 30.2 13.3C33.4 13.3 36 15.8 36 19.2C36 28.4 24 36.2 24 36.2Z"
        stroke="#B38359"
        strokeWidth="1.2"
        strokeDasharray="2.5 2"
      />
      {/* Destello central de 4 puntas */}
      <path
        d="M24 19.5L25.4 23.1L29 24.5L25.4 25.9L24 29.5L22.6 25.9L19 24.5L22.6 23.1L24 19.5Z"
        fill="#9C6A44"
      />
      <circle cx="11" cy="11" r="1.2" fill="#B38359" />
      <circle cx="37" cy="11" r="1.2" fill="#B38359" />
    </svg>
  );
}

export function OrnamentDivider() {
  return (
    <div className="ornament-divider" aria-hidden="true">
      <span className="ornament-line" />
      <Sparkles size={14} className="ornament-sparkle" />
      <Heart size={13} className="ornament-heart" fill="currentColor" />
      <Sparkles size={14} className="ornament-sparkle" />
      <span className="ornament-line" />
    </div>
  );
}

export function DoorMotifIcon({ motif, className = 'door-motif-icon' }) {
  switch (motif) {
    case 'wax-seal':
      return <WaxSealSvg className={className} />;
    case 'ribbon':
      return <RibbonBowSvg className={className} />;
    case 'mistletoe':
      return <MistletoeSvg className={className} />;
    case 'twelve-heart':
      return <TwelveHeartSvg className={className} />;
    case 'heart':
      return <Heart className={className} strokeWidth={1.7} fill="currentColor" />;
    case 'star':
      return <Star className={className} strokeWidth={1.7} fill="currentColor" />;
    case 'envelope':
      return <Mail className={className} strokeWidth={1.7} />;
    case 'mug':
      return <Coffee className={className} strokeWidth={1.7} />;
    case 'sparkles':
    default:
      return <Sparkles className={className} strokeWidth={1.7} />;
  }
}
