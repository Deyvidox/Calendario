import React, { useEffect, useState } from 'react';
import {
  CalendarHeart,
  Check,
  ChevronLeft,
  ChevronRight,
  Disc3,
  ExternalLink,
  Heart,
  Lock,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/adventDays';
import { WaxSealSvg } from './RomanticMotifs';

export function SurpriseModal({
  dayData,
  isFirstOpen,
  isFavorite,
  isRedeemed,
  onToggleFavorite,
  onToggleRedeem,
  onClose,
  onNavigate,
  hasPrev,
  hasNext,
  defaultSignature,
}) {
  const [isEnvelopeSealed, setIsEnvelopeSealed] = useState(isFirstOpen);
  const [isSecretRevealed, setIsSecretRevealed] = useState(false);

  // Al cambiar de día dentro del modal, reseteamos la revelación secreta y evaluamos sello
  useEffect(() => {
    setIsEnvelopeSealed(isFirstOpen);
    setIsSecretRevealed(false);
  }, [dayData.day, isFirstOpen]);

  // Cerrar con Escape o navegar con flechas del teclado
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onNavigate(-1);
      if (e.key === 'ArrowRight' && hasNext) onNavigate(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onNavigate, hasPrev, hasNext]);

  const handleBreakSeal = () => {
    setIsEnvelopeSealed(false);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-day-title"
      onClick={onClose}
    >
      <div className="modal-shell" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Cerrar sorpresa"
        >
          <X size={18} />
        </button>

        {isEnvelopeSealed ? (
          <div className="envelope-stage">
            <div className="envelope-card">
              <div className="envelope-flap" aria-hidden="true" />
              <div className="envelope-content">
                <span className="envelope-date-pill">
                  {dayData.day} de diciembre · {CATEGORY_LABELS[dayData.type]}
                </span>
                <h2 className="envelope-heading">Tienes una sorpresa esperando</h2>
                <p className="envelope-subtext">{dayData.teaser}</p>

                <button
                  type="button"
                  className="wax-seal-btn"
                  onClick={handleBreakSeal}
                >
                  <WaxSealSvg className="wax-seal-btn-svg" />
                  <span className="wax-seal-btn-label">Toca para abrir el sobre ✨</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <article className="letter-card">
            <header className="letter-header">
              <div className="letter-meta-row">
                <span className="letter-day-pill">
                  Día {String(dayData.day).padStart(2, '0')} · Diciembre
                </span>
                <span className="letter-category-pill">
                  <Sparkles size={12} />
                  {CATEGORY_LABELS[dayData.type]}
                </span>
              </div>

              <h2 id="modal-day-title" className="letter-title">
                {dayData.title}
              </h2>
            </header>

            <div className="letter-body">
              {dayData.type === 'letter' && (
                <div className="content-letter">
                  {dayData.greeting && (
                    <p className="handwritten-greeting">{dayData.greeting}</p>
                  )}
                  <p className="letter-paragraph">{dayData.message}</p>
                  {dayData.extraNote && (
                    <div className="letter-ps-note">
                      <span>P.D.:</span> {dayData.extraNote}
                    </div>
                  )}
                  <p className="handwritten-signature">
                    {dayData.signature || defaultSignature}
                  </p>
                </div>
              )}

              {dayData.type === 'coupon' && (
                <div className="content-coupon">
                  <div className={`coupon-ticket ${isRedeemed ? 'is-redeemed' : ''}`}>
                    <div className="coupon-ticket-header">
                      <Ticket size={18} />
                      <span>VALE ROMÁNTICO OFICIAL</span>
                    </div>
                    <h3 className="coupon-ticket-title">{dayData.couponTitle}</h3>
                    <p className="coupon-ticket-desc">{dayData.message}</p>
                    <div className="coupon-ticket-footer">
                      <span>{dayData.validNote}</span>
                      <button
                        type="button"
                        className={`redeem-btn ${isRedeemed ? 'is-redeemed' : ''}`}
                        onClick={() => onToggleRedeem(dayData.day)}
                      >
                        {isRedeemed ? (
                          <>
                            <Check size={15} />
                            <span>¡Vale canjeado!</span>
                          </>
                        ) : (
                          <>
                            <Heart size={15} />
                            <span>Canjear este vale</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {dayData.type === 'memory' && (
                <div className="content-memory">
                  <figure className="polaroid-frame">
                    <span className="washi-tape" aria-hidden="true" />
                    <div className="polaroid-photo-slot">
                      {dayData.imageUrl ? (
                        <img src={dayData.imageUrl} alt={dayData.title} />
                      ) : (
                        <div className="polaroid-placeholder">
                          <Heart size={32} className="polaroid-placeholder-heart" />
                          <span>Espacio para nuestra foto especial</span>
                          <small>
                            {dayData.memoryLocation} · {dayData.memoryDate}
                          </small>
                        </div>
                      )}
                    </div>
                    <figcaption className="polaroid-caption">
                      <p>{dayData.caption}</p>
                      <span className="polaroid-date">
                        {dayData.memoryDate} — {dayData.memoryLocation}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              )}

              {dayData.type === 'playlist' && (
                <div className="content-playlist">
                  <div className="vinyl-card">
                    <div className="vinyl-disc-wrap" aria-hidden="true">
                      <Disc3 size={56} className="vinyl-disc-icon" />
                    </div>
                    <div className="vinyl-info">
                      <span className="vinyl-label">Sonando para ti</span>
                      <h3 className="vinyl-song">{dayData.songTitle}</h3>
                      <p className="vinyl-artist">{dayData.artist}</p>
                    </div>
                  </div>
                  {dayData.lyricQuote && (
                    <blockquote className="lyric-quote">{dayData.lyricQuote}</blockquote>
                  )}
                  <p className="letter-paragraph">{dayData.message}</p>
                  {dayData.linkUrl && (
                    <a
                      href={dayData.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="playlist-link-btn"
                    >
                      <span>{dayData.linkLabel || 'Escuchar canción'}</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              )}

              {dayData.type === 'date' && (
                <div className="content-date">
                  <div className="date-invite-card">
                    <div className="date-invite-badges">
                      <span className="date-meta-chip">
                        <CalendarHeart size={14} />
                        {dayData.dateWhen}
                      </span>
                      <span className="date-meta-chip">
                        <Sparkles size={14} />
                        {dayData.dateVibe}
                      </span>
                    </div>
                    <p className="letter-paragraph">{dayData.message}</p>
                  </div>
                </div>
              )}

              {dayData.type === 'prompt' && (
                <div className="content-prompt">
                  <div className={`secret-box ${isSecretRevealed ? 'is-revealed' : ''}`}>
                    {!isSecretRevealed ? (
                      <button
                        type="button"
                        className="reveal-secret-btn"
                        onClick={() => setIsSecretRevealed(true)}
                      >
                        <Lock size={18} />
                        <span>Toca para revelar el mensaje secreto</span>
                      </button>
                    ) : (
                      <div className="secret-revealed-content">
                        <p className="secret-text">{dayData.secretReveal}</p>
                        {dayData.message && (
                          <p className="secret-submessage">{dayData.message}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <footer className="letter-footer">
              <button
                type="button"
                className={`fav-action-btn ${isFavorite ? 'is-active' : ''}`}
                onClick={() => onToggleFavorite(dayData.day)}
              >
                <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                <span>{isFavorite ? 'Guardado en favoritos' : 'Me encantó'}</span>
              </button>

              <div className="modal-nav-group">
                <button
                  type="button"
                  className="modal-nav-btn"
                  onClick={() => onNavigate(-1)}
                  disabled={!hasPrev}
                  aria-label="Día anterior"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="modal-nav-btn"
                  onClick={() => onNavigate(1)}
                  disabled={!hasNext}
                  aria-label="Siguiente día"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}
