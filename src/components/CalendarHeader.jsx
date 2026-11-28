import React from 'react';
import { CalendarHeart, DoorOpen, Heart, Sparkles } from 'lucide-react';
import { FestiveSprigSvg, OrnamentDivider } from './RomanticMotifs';

export function CalendarHeader({
  config,
  openedCount,
  favoritesCount,
  totalDays,
  filterMode,
  onChangeFilterMode,
  onReplayWelcome,
}) {
  const progressPct = Math.round((openedCount / totalDays) * 100);

  return (
    <header className="calendar-header">
      <div className="header-eyebrow">
        <Sparkles size={13} />
        <span>{config.eyebrow}</span>
        <Sparkles size={13} />
      </div>

      <h1 className="header-title">{config.title}</h1>

      <div className="header-dedication-row">
        <FestiveSprigSvg className="header-sprig-svg" />
        <p className="header-dedication">
          Para <strong>{config.recipientName}</strong>
          <span className="dedication-dot">·</span>
          <span>con amor de {config.authorName}</span>
        </p>
        <FestiveSprigSvg className="header-sprig-svg header-sprig-svg--flipped" />
      </div>

      <p className="header-subtitle">{config.subtitle}</p>

      <OrnamentDivider />

      <div className="header-stats-row">
        <div className="stat-pill stat-pill--progress">
          <div className="stat-pill-top">
            <CalendarHeart size={16} className="stat-icon" />
            <span>
              <strong>{openedCount}</strong> de {totalDays} sobres abiertos
            </span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="stat-pill">
          <Heart size={15} className="stat-icon stat-icon--heart" fill="currentColor" />
          <span>
            <strong>{favoritesCount}</strong> favoritos
          </span>
        </div>
      </div>

      {/* Filtros y botón de Ver puerta */}
      <div className="header-actions-row">
        <div className="header-filter-pills" role="group" aria-label="Filtrar días">
          <button
            type="button"
            className={`filter-chip ${filterMode === 'all' ? 'is-active' : ''}`}
            onClick={() => onChangeFilterMode('all')}
          >
            Todos (24)
          </button>
          <button
            type="button"
            className={`filter-chip ${filterMode === 'favorites' ? 'is-active' : ''}`}
            onClick={() => onChangeFilterMode('favorites')}
          >
            Favoritos ♥
          </button>
        </div>

        <button
          type="button"
          className="replay-door-btn"
          onClick={onReplayWelcome}
          title="Volver a ver la puerta de bienvenida"
        >
          <DoorOpen size={14} />
          <span>Ver puerta</span>
        </button>
      </div>
    </header>
  );
}
