import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarHeart,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Disc3,
  ExternalLink,
  Gift,
  Heart,
  ImagePlus,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Ticket,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/adventDays';
import { WaxSealSvg } from './RomanticMotifs';

const PHOTOS_STORAGE_KEY = 'romantic_advent_photos_v1';

function readStoredPhotos() {
  try {
    const raw = localStorage.getItem(PHOTOS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function buildMemoryDeck(pairs) {
  if (!Array.isArray(pairs) || pairs.length === 0) return [];
  const deck = pairs.flatMap((pair) => [
    { uid: `${pair.id}-a`, pairId: pair.id, emoji: pair.emoji, label: pair.label, message: pair.message },
    { uid: `${pair.id}-b`, pairId: pair.id, emoji: pair.emoji, label: pair.label, message: pair.message },
  ]);
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Redimensiona la imagen seleccionada para guardarla de forma ligera en localStorage.
 */
function resizeImageToDataUrl(file, maxDimension = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Archivo de imagen inválido'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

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
  const [customPhotos, setCustomPhotos] = useState(() => readStoredPhotos());

  // Estado del minijuego Memorama ("Encuentra nuestros momentos")
  const [memoryCards, setMemoryCards] = useState(() => buildMemoryDeck(dayData.pairs));
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [lastMatchNote, setLastMatchNote] = useState('');
  const [isCheckingPair, setIsCheckingPair] = useState(false);
  const flipTimeoutRef = useRef(null);

  // Estado del reproductor de música integrado
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [localAudioUrls, setLocalAudioUrls] = useState({});

  const activeAudioSrc = localAudioUrls[dayData.day] || dayData.audioUrl || '';

  useEffect(() => {
    try {
      localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(customPhotos));
    } catch {
      // Ignorar si el almacenamiento local está lleno
    }
  }, [customPhotos]);

  const handleAssignPhoto = async (slotId, event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setCustomPhotos((prev) => ({ ...prev, [slotId]: dataUrl }));
    } catch {
      // Archivo inválido o no soportado
    }
  };

  const handleRemovePhoto = (slotId) => {
    setCustomPhotos((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  // Al cambiar de día dentro del modal, reseteamos la revelación secreta, audio, juego y evaluamos sello
  useEffect(() => {
    if (flipTimeoutRef.current) {
      clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
    setIsEnvelopeSealed(isFirstOpen);
    setIsSecretRevealed(false);
    setMemoryCards(buildMemoryDeck(dayData.pairs));
    setFlippedIndices([]);
    setMatchedIds([]);
    setMemoryMoves(0);
    setLastMatchNote('');
    setIsCheckingPair(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [dayData.day, dayData.pairs, isFirstOpen]);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
    };
  }, []);

  const togglePlayAudio = async () => {
    const audio = audioRef.current;
    if (!audio || !activeAudioSrc) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeekAudio = (e) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const toggleMuteAudio = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) audioRef.current.muted = next;
      return next;
    });
  };

  const handleLoadLocalAudio = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setLocalAudioUrls((prev) => ({ ...prev, [dayData.day]: objectUrl }));
    setIsPlaying(false);
    setCurrentTime(0);
  };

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

  const totalPairs = Array.isArray(dayData.pairs) ? dayData.pairs.length : 0;
  const isMemoryWon = totalPairs > 0 && matchedIds.length === totalPairs;

  const handleFlipMemoryCard = (cardIndex) => {
    if (isCheckingPair || isMemoryWon) return;
    const card = memoryCards[cardIndex];
    if (!card) return;
    if (flippedIndices.includes(cardIndex) || matchedIds.includes(card.pairId)) return;

    const nextFlipped = [...flippedIndices, cardIndex];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = memoryCards[firstIdx];
      const secondCard = memoryCards[secondIdx];

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        setMatchedIds((prev) => [...prev, firstCard.pairId]);
        setLastMatchNote(firstCard.message || '');
        setFlippedIndices([]);
      } else {
        setIsCheckingPair(true);
        flipTimeoutRef.current = setTimeout(() => {
          setFlippedIndices([]);
          setIsCheckingPair(false);
        }, 720);
      }
    }
  };

  const handleRestartMemory = () => {
    if (flipTimeoutRef.current) {
      clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
    setMemoryCards(buildMemoryDeck(dayData.pairs));
    setFlippedIndices([]);
    setMatchedIds([]);
    setMemoryMoves(0);
    setLastMatchNote('');
    setIsCheckingPair(false);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-day-title"
      onClick={onClose}
    >
      <div
        className={[
          'modal-shell',
          dayData.variant === 'twelve' ? 'modal-shell--twelve' : '',
          dayData.variant === 'finale' ? 'modal-shell--finale' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={(e) => e.stopPropagation()}
      >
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
                  {dayData.day} de diciembre · {dayData.categoryLabel || CATEGORY_LABELS[dayData.type]}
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
                  {dayData.categoryLabel || CATEGORY_LABELS[dayData.type]}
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

                  <div className="letter-paragraphs">
                    {(Array.isArray(dayData.paragraphs) && dayData.paragraphs.length > 0
                      ? dayData.paragraphs
                      : [dayData.message]
                    )
                      .filter(Boolean)
                      .map((paragraph, index) => (
                        <p key={index} className="letter-paragraph">
                          {paragraph}
                        </p>
                      ))}
                  </div>

                  {Array.isArray(dayData.photoSlots) && dayData.photoSlots.length > 0 && (
                    <section className="letter-memories-section" aria-label="Espacios para fotos">
                      {!dayData.cleanPhotoGallery && (
                        <div className="letter-memories-heading">
                          <Camera size={15} />
                          <span>{dayData.photoSectionTitle || 'Espacios para nuestros recuerdos'}</span>
                        </div>
                      )}

                      <div
                        className={`letter-memories-grid ${
                          dayData.cleanPhotoGallery ? 'letter-memories-grid--large' : ''
                        }`}
                      >
                        {dayData.photoSlots.map((slot) => {
                          const assignedSrc = customPhotos[slot.id] || slot.imageUrl;
                          const hasCustomPhoto = Boolean(customPhotos[slot.id]);
                          const isClean = Boolean(dayData.cleanPhotoGallery);

                          return (
                            <figure
                              key={slot.id}
                              className={`letter-photo-card ${
                                isClean ? 'letter-photo-card--clean' : ''
                              }`}
                            >
                              <div
                                className={`letter-photo-frame ${
                                  isClean ? 'letter-photo-frame--clean' : ''
                                }`}
                              >
                                {assignedSrc ? (
                                  <>
                                    <img src={assignedSrc} alt={slot.label || 'Recuerdo'} />
                                    {!isClean && (
                                      <div className="letter-photo-actions">
                                        <label className="letter-photo-action-btn">
                                          <ImagePlus size={13} />
                                          <span>Cambiar</span>
                                          <input
                                            type="file"
                                            accept="image/*"
                                            className="sr-only-input"
                                            onChange={(e) => handleAssignPhoto(slot.id, e)}
                                          />
                                        </label>
                                        {hasCustomPhoto && (
                                          <button
                                            type="button"
                                            className="letter-photo-action-btn is-danger"
                                            onClick={() => handleRemovePhoto(slot.id)}
                                            aria-label={`Quitar foto de ${slot.label}`}
                                          >
                                            <Trash2 size={13} />
                                          </button>
                                        )}
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <label className="letter-photo-placeholder">
                                    <ImagePlus size={26} className="letter-photo-placeholder-icon" />
                                    {!isClean && slot.label && (
                                      <span className="letter-photo-slot-label">{slot.label}</span>
                                    )}
                                    <span className="letter-photo-upload-pill">
                                      {isClean ? 'Subir foto' : 'Subir o asignar foto'}
                                    </span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="sr-only-input"
                                      onChange={(e) => handleAssignPhoto(slot.id, e)}
                                    />
                                  </label>
                                )}
                              </div>

                              {!isClean && (
                                <figcaption className="letter-photo-caption">
                                  {slot.dateBadge && (
                                    <span className="letter-photo-badge">{slot.dateBadge}</span>
                                  )}
                                  <strong className="letter-photo-title">{slot.label}</strong>
                                  {slot.caption && <p>{slot.caption}</p>}
                                </figcaption>
                              )}
                            </figure>
                          );
                        })}
                      </div>
                    </section>
                  )}

                  {dayData.giftBox && (
                    <section className="finale-gift-box" aria-label="Invitación a abrir tu regalo">
                      <div className="finale-gift-header">
                        <span className="finale-gift-icon">
                          <Gift size={18} />
                        </span>
                        <div>
                          <h3 className="finale-gift-title">{dayData.giftBox.title}</h3>
                          <p className="finale-gift-desc">{dayData.giftBox.description}</p>
                        </div>
                      </div>

                      {dayData.giftBox.note && (
                        <p className="finale-gift-note">{dayData.giftBox.note}</p>
                      )}

                      {dayData.giftBox.id && (
                        <div className="finale-gift-photo-slot">
                        {customPhotos[dayData.giftBox.id] || dayData.giftBox.imageUrl ? (
                          <div className="letter-photo-frame">
                            <img
                              src={customPhotos[dayData.giftBox.id] || dayData.giftBox.imageUrl}
                              alt={dayData.giftBox.title}
                            />
                            <div className="letter-photo-actions">
                              <label className="letter-photo-action-btn">
                                <ImagePlus size={13} />
                                <span>Cambiar</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only-input"
                                  onChange={(e) => handleAssignPhoto(dayData.giftBox.id, e)}
                                />
                              </label>
                              {customPhotos[dayData.giftBox.id] && (
                                <button
                                  type="button"
                                  className="letter-photo-action-btn is-danger"
                                  onClick={() => handleRemovePhoto(dayData.giftBox.id)}
                                  aria-label="Quitar foto del regalo"
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                          </div>
                        ) : (
                          <label className="finale-gift-upload-btn">
                            <ImagePlus size={15} />
                            <span>Añadir foto del regalo (opcional)</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only-input"
                              onChange={(e) => handleAssignPhoto(dayData.giftBox.id, e)}
                            />
                          </label>
                        )}
                        </div>
                      )}
                    </section>
                  )}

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
                  <div className="vinyl-player-card">
                    <div className="vinyl-card-top">
                      <div className="vinyl-disc-wrap" aria-hidden="true">
                        {dayData.coverUrl ? (
                          <img
                            src={dayData.coverUrl}
                            alt={`${dayData.songTitle} - ${dayData.artist}`}
                            className={`vinyl-cover-art ${isPlaying ? 'is-spinning' : ''}`}
                          />
                        ) : (
                          <Disc3
                            size={56}
                            className={`vinyl-disc-icon ${
                              isPlaying || dayData.spotifyTrackId ? 'is-spinning' : ''
                            }`}
                          />
                        )}
                      </div>
                      <div className="vinyl-info">
                        <span className="vinyl-label">Sonando para ti</span>
                        <h3 className="vinyl-song">{dayData.songTitle}</h3>
                        <p className="vinyl-artist">{dayData.artist}</p>
                      </div>
                    </div>

                    {dayData.spotifyTrackId ? (
                      <div className="spotify-embed-wrap">
                        <iframe
                          src={`https://open.spotify.com/embed/track/${dayData.spotifyTrackId}?utm_source=generator&theme=0`}
                          title={`${dayData.songTitle} - ${dayData.artist}`}
                          height="152"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                        />
                      </div>
                    ) : dayData.spotifyPlaylistId ? (
                      <div className="spotify-embed-wrap">
                        <iframe
                          src={`https://open.spotify.com/embed/playlist/${dayData.spotifyPlaylistId}?utm_source=generator&theme=0`}
                          title={`${dayData.songTitle} - ${dayData.artist}`}
                          height="352"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                        />
                      </div>
                    ) : dayData.youtubeId ? (
                      <div className="youtube-embed-wrap">
                        <iframe
                          src={`https://www.youtube.com/embed/${dayData.youtubeId}?rel=0&modestbranding=1`}
                          title={`${dayData.songTitle} - ${dayData.artist}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <>
                        <div className="audio-controls-bar">
                          {activeAudioSrc && (
                            <audio
                              ref={audioRef}
                              src={activeAudioSrc}
                              preload="metadata"
                              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                              onEnded={() => setIsPlaying(false)}
                            />
                          )}

                          <button
                            type="button"
                            className="audio-play-btn"
                            onClick={togglePlayAudio}
                            disabled={!activeAudioSrc}
                            aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
                          >
                            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                          </button>

                          <div className="audio-progress-wrap">
                            <input
                              type="range"
                              className="audio-seek-slider"
                              min={0}
                              max={duration || 0}
                              step={0.5}
                              value={Math.min(currentTime, duration || 0)}
                              onChange={handleSeekAudio}
                              disabled={!activeAudioSrc || !duration}
                              aria-label="Progreso de la canción"
                            />
                            <div className="audio-time-row">
                              <span>{formatTime(currentTime)}</span>
                              <span>{duration ? formatTime(duration) : '--:--'}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="audio-mute-btn"
                            onClick={toggleMuteAudio}
                            disabled={!activeAudioSrc}
                            aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                          >
                            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                          </button>
                        </div>

                        {!activeAudioSrc && (
                          <div className="audio-empty-bar">
                            <span>Sin audio cargado todavía</span>
                            <label className="audio-upload-pill">
                              <Upload size={13} />
                              <span>Cargar MP3</span>
                              <input
                                type="file"
                                accept="audio/*"
                                className="sr-only-input"
                                onChange={handleLoadLocalAudio}
                              />
                            </label>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {dayData.lyricQuote &&
                    (Array.isArray(dayData.lyricQuote) ? (
                      dayData.lyricQuote.map((quote, idx) => (
                        <blockquote key={idx} className="lyric-quote">
                          {quote}
                        </blockquote>
                      ))
                    ) : (
                      <blockquote className="lyric-quote">{dayData.lyricQuote}</blockquote>
                    ))}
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
                    {dayData.imageUrl && (
                      <div className="date-photo-wrap">
                        <img src={dayData.imageUrl} alt={dayData.title} />
                      </div>
                    )}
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

              {dayData.type === 'minigame' && (
                <div className="content-minigame">
                  {dayData.gameIntro && (
                    <p className="minigame-intro">{dayData.gameIntro}</p>
                  )}

                  <div className="memory-hud-row">
                    <span className="minigame-step-pill">
                      Pares: {matchedIds.length} / {totalPairs}
                    </span>
                    <span className="memory-moves-pill">
                      Intentos: {memoryMoves}
                    </span>
                    <button
                      type="button"
                      className="memory-reset-mini-btn"
                      onClick={handleRestartMemory}
                      aria-label="Barajar de nuevo"
                    >
                      <RotateCcw size={13} />
                      <span>Barajar</span>
                    </button>
                  </div>

                  <div className="memory-board" role="grid" aria-label="Tablero de memoria">
                    {memoryCards.map((card, idx) => {
                      const isMatched = matchedIds.includes(card.pairId);
                      const isFlipped = isMatched || flippedIndices.includes(idx);

                      return (
                        <button
                          key={card.uid}
                          type="button"
                          className={`memory-card-btn ${isFlipped ? 'is-flipped' : ''} ${
                            isMatched ? 'is-matched' : ''
                          }`}
                          onClick={() => handleFlipMemoryCard(idx)}
                          disabled={isFlipped || isCheckingPair}
                          aria-label={isFlipped ? card.label : `Carta ${idx + 1}`}
                        >
                          <span className="memory-card-inner">
                            <span className="memory-card-face memory-card-back" aria-hidden="true">
                              <Heart size={18} />
                            </span>
                            <span className="memory-card-face memory-card-front">
                              <span className="memory-card-emoji" aria-hidden="true">
                                {card.emoji}
                              </span>
                              <span className="memory-card-label">{card.label}</span>
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {lastMatchNote && !isMemoryWon && (
                    <div className="minigame-reaction-box" key={lastMatchNote}>
                      <p className="minigame-reaction-text">✨ {lastMatchNote}</p>
                    </div>
                  )}

                  {isMemoryWon && (
                    <div className="minigame-result-card">
                      <div className="minigame-result-badge">
                        <Sparkles size={16} />
                        <span>Completado en {memoryMoves} intentos</span>
                      </div>
                      <h3 className="minigame-result-title">
                        {dayData.gameOutro?.title || '¡Encontraste todos nuestros momentos!'}
                      </h3>
                      <p className="minigame-result-message">
                        {dayData.gameOutro?.message}
                      </p>
                      <button
                        type="button"
                        className="minigame-restart-btn"
                        onClick={handleRestartMemory}
                      >
                        <RotateCcw size={14} />
                        <span>Jugar otra vez</span>
                      </button>
                    </div>
                  )}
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
