import React, { useState } from 'react';
import { Heart, Lock, Sparkles } from 'lucide-react';
import { DoorMotifIcon } from './RomanticMotifs';
import { CATEGORY_LABELS } from '../data/adventDays';
import { adventConfig } from '../config/adventConfig';

const WEEKDAY_NAMES = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

export function AdventDoor({
  dayData,
  availability,
  isOpened,
  isFavorite,
  onSelectDay,
  onLockedClick,
}) {
  const [isShaking, setIsShaking] = useState(false);
  const { day, palette, motif, title, type, variant } = dayData;
  const { isUnlocked, isToday, daysUntilUnlock } = availability;

  const formattedDay = String(day).padStart(2, '0');
  const isFinale = day === 24;
  const isTwelve = variant === 'twelve';
  const weekdayName =
    WEEKDAY_NAMES[new Date(adventConfig.targetYear, adventConfig.targetMonth, day).getDay()];

  const handleClick = () => {
    if (!isUnlocked) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 520);
      onLockedClick(day, daysUntilUnlock);
      return;
    }
    onSelectDay(day);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={[
        'advent-door',
        `advent-door--${palette}`,
        isFinale ? 'advent-door--finale' : '',
        isTwelve ? 'advent-door--twelve' : '',
        isUnlocked ? 'is-unlocked' : 'is-locked',
        isOpened ? 'is-opened' : '',
        isToday ? 'is-today' : '',
        isShaking ? 'is-shaking' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={
        isUnlocked
          ? `Día ${day} de diciembre: ${title}. ${isOpened ? 'Ya abierto' : 'Listo para abrir'}`
          : `Día ${day} de diciembre: bloqueado hasta su fecha`
      }
    >
      {/* Marco interior decorativo estilo papelería */}
      <span className="door-inner-frame" aria-hidden="true" />

      {/* Etiqueta superior: "Hoy", "Abierto", o candadito */}
      <div className="door-top-row">
        <span className="door-month-tag">DIC</span>

        <div className="door-badges">
          <span className="door-weekday-tag">{weekdayName}</span>

          {isFavorite && (
            <span className="door-fav-badge" title="En tus favoritos">
              <Heart size={12} fill="currentColor" />
            </span>
          )}

          {isToday && isUnlocked && (
            <span className="door-today-pill">
              <Sparkles size={10} />
              Hoy
            </span>
          )}

          {!isUnlocked && (
            <span className="door-lock-pill" title={`Disponible en ${daysUntilUnlock} días`}>
              <Lock size={11} />
            </span>
          )}
        </div>
      </div>

      {/* Número principal estilo foil */}
      <div className="door-center">
        <span className="door-number">{formattedDay}</span>
        <div className="door-motif-wrap">
          <DoorMotifIcon motif={motif} className="door-motif-svg" />
        </div>
      </div>

      {/* Pie de tarjeta: estado o título descubierto */}
      <div className="door-footer">
        {!isUnlocked ? (
          <span className="door-hint door-hint--locked">
            {daysUntilUnlock === 1 ? 'Falta 1 día' : `En ${daysUntilUnlock} días`}
          </span>
        ) : isOpened ? (
          <span className="door-opened-title" title={title}>
            {title}
          </span>
        ) : (
          <span className="door-hint door-hint--ready">
            {isFinale ? 'Gran sorpresa ✨' : CATEGORY_LABELS[type]}
          </span>
        )}
      </div>

      {/* Sello sutil en esquina si ya fue abierto */}
      {isOpened && isUnlocked && (
        <span className="door-opened-ribbon" aria-hidden="true">
          Abierto ♥
        </span>
      )}
    </button>
  );
}
