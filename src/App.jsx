import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Sparkles } from 'lucide-react';
import { adventConfig } from './config/adventConfig';
import { adventDays } from './data/adventDays';
import { getDayAvailability, getLockedMessage } from './utils/dateValidation';
import { SnowfallBackdrop } from './components/SnowfallBackdrop';
import { WelcomeDoor } from './components/WelcomeDoor';
import { CalendarHeader } from './components/CalendarHeader';
import { AdventDoor } from './components/AdventDoor';
import { SurpriseModal } from './components/SurpriseModal';

const STORAGE_KEYS = {
  opened: 'romantic_advent_opened_v1',
  favorites: 'romantic_advent_favorites_v1',
  redeemed: 'romantic_advent_redeemed_v1',
  entered: 'romantic_advent_entered_v1',
};

function readStoredList(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(
    () => localStorage.getItem(STORAGE_KEYS.entered) === '1'
  );

  const [openedDays, setOpenedDays] = useState(() => readStoredList(STORAGE_KEYS.opened));
  const [favoriteDays, setFavoriteDays] = useState(() => readStoredList(STORAGE_KEYS.favorites));
  const [redeemedDays, setRedeemedDays] = useState(() => readStoredList(STORAGE_KEYS.redeemed));

  const [filterMode, setFilterMode] = useState('all');

  // Modal activo
  const [selectedDayNum, setSelectedDayNum] = useState(null);
  const [openedInSessionFirstTime, setOpenedInSessionFirstTime] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState('');

  // Persistencia
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.opened, JSON.stringify(openedDays));
  }, [openedDays]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteDays));
  }, [favoriteDays]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.redeemed, JSON.stringify(redeemedDays));
  }, [redeemedDays]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3400);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (selectedDayNum === null) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedDayNum]);

  const referenceDate = useMemo(() => new Date(), []);

  const enrichedDays = useMemo(() => {
    return adventDays.map((dayData) => {
      const availability = getDayAvailability(dayData.day, {
        referenceDate,
        enforceDateLock: adventConfig.enforceDateLock,
        targetYear: adventConfig.targetYear,
        targetMonth: adventConfig.targetMonth,
      });
      return { dayData, availability };
    });
  }, [referenceDate]);

  const visibleDays = useMemo(() => {
    if (filterMode === 'favorites') {
      return enrichedDays.filter(({ dayData }) => favoriteDays.includes(dayData.day));
    }
    return enrichedDays;
  }, [enrichedDays, filterMode, favoriteDays]);

  const unlockedDayNumbers = useMemo(
    () =>
      enrichedDays
        .filter(({ availability }) => availability.isUnlocked)
        .map(({ dayData }) => dayData.day),
    [enrichedDays]
  );

  const handleEnter = () => {
    setHasEntered(true);
    localStorage.setItem(STORAGE_KEYS.entered, '1');
  };

  const handleReplayWelcome = () => {
    setHasEntered(false);
    localStorage.removeItem(STORAGE_KEYS.entered);
  };

  const handleSelectDay = (dayNumber) => {
    const alreadyOpened = openedDays.includes(dayNumber);
    setOpenedInSessionFirstTime(!alreadyOpened);
    if (!alreadyOpened) {
      setOpenedDays((prev) => [...prev, dayNumber]);
    }
    setSelectedDayNum(dayNumber);
  };

  const handleLockedClick = (dayNumber, daysUntilUnlock) => {
    setToastMessage(getLockedMessage(dayNumber, daysUntilUnlock));
  };

  const toggleItemInList = (setter, dayNumber) => {
    setter((prev) =>
      prev.includes(dayNumber) ? prev.filter((item) => item !== dayNumber) : [...prev, dayNumber]
    );
  };

  const activeDayData = useMemo(
    () => adventDays.find((d) => d.day === selectedDayNum) || null,
    [selectedDayNum]
  );

  const currentUnlockedIdx = selectedDayNum ? unlockedDayNumbers.indexOf(selectedDayNum) : -1;
  const hasPrev = currentUnlockedIdx > 0;
  const hasNext = currentUnlockedIdx >= 0 && currentUnlockedIdx < unlockedDayNumbers.length - 1;

  const handleNavigateModal = (direction) => {
    const nextIdx = currentUnlockedIdx + direction;
    if (nextIdx >= 0 && nextIdx < unlockedDayNumbers.length) {
      const targetDay = unlockedDayNumbers[nextIdx];
      handleSelectDay(targetDay);
    }
  };

  if (!hasEntered) {
    return (
      <div className="app-entrance-root">
        <WelcomeDoor config={adventConfig} onEnter={handleEnter} />
      </div>
    );
  }

  return (
    <div className="app-shell app-shell--reveal">
      <SnowfallBackdrop />

      <main className="calendar-container">
        <CalendarHeader
          config={adventConfig}
          openedCount={openedDays.length}
          favoritesCount={favoriteDays.length}
          totalDays={adventDays.length}
          filterMode={filterMode}
          onChangeFilterMode={setFilterMode}
          onReplayWelcome={handleReplayWelcome}
        />

        {visibleDays.length === 0 ? (
          <section className="empty-favorites">
            <Heart size={28} className="empty-favorites-icon" />
            <p>Aún no has marcado ningún sobrecito como favorito.</p>
            <button
              type="button"
              className="empty-fav-btn"
              onClick={() => setFilterMode('all')}
            >
              Ver los 24 días
            </button>
          </section>
        ) : (
          <section className="advent-grid" aria-label="Días del calendario de adviento">
            {visibleDays.map(({ dayData, availability }) => (
              <AdventDoor
                key={dayData.day}
                dayData={dayData}
                availability={availability}
                isOpened={openedDays.includes(dayData.day)}
                isFavorite={favoriteDays.includes(dayData.day)}
                onSelectDay={handleSelectDay}
                onLockedClick={handleLockedClick}
              />
            ))}
          </section>
        )}

        <footer className="calendar-footer">
          <div className="footer-dedication">
            <Sparkles size={14} />
            <span>
              Hecho con mucho amor para <strong>{adventConfig.recipientName}</strong>
            </span>
            <Sparkles size={14} />
          </div>
          <p className="footer-credits">{adventConfig.footerCredit}</p>
        </footer>
      </main>

      {toastMessage &&
        createPortal(
          <div className="romantic-toast" role="status" aria-live="polite">
            {toastMessage}
          </div>,
          document.body
        )}

      {activeDayData &&
        createPortal(
          <SurpriseModal
            dayData={activeDayData}
            isFirstOpen={openedInSessionFirstTime}
            isFavorite={favoriteDays.includes(activeDayData.day)}
            isRedeemed={redeemedDays.includes(activeDayData.day)}
            onToggleFavorite={(day) => toggleItemInList(setFavoriteDays, day)}
            onToggleRedeem={(day) => toggleItemInList(setRedeemedDays, day)}
            onClose={() => setSelectedDayNum(null)}
            onNavigate={handleNavigateModal}
            hasPrev={hasPrev}
            hasNext={hasNext}
            defaultSignature={adventConfig.signature}
          />,
          document.body
        )}
    </div>
  );
}
