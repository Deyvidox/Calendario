/**
 * Lógica de validación de fechas para el Calendario de Adviento (Días 1 al 24).
 */

const MONTH_NAME_ES = 'diciembre';

/**
 * Normaliza una fecha al inicio del día en hora local (00:00:00) para comparar días calendario exactos.
 */
export function startOfLocalDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * Formatea una fecha como "X de diciembre" en español.
 */
export function formatAdventDateLabel(dayNumber) {
  return `${dayNumber} de ${MONTH_NAME_ES}`;
}

/**
 * Calcula el estado de disponibilidad de un día del calendario (1-24).
 *
 * @param {number} dayNumber - Número del día (1 a 24).
 * @param {object} options
 * @param {Date} [options.referenceDate] - Fecha actual o simulada.
 * @param {boolean} [options.enforceDateLock] - Si es false, todos los días quedan desbloqueados para editar/previsualizar.
 * @param {number} [options.targetYear] - Año del calendario (ej. 2026).
 * @param {number} [options.targetMonth] - Mes objetivo 0-indexado (11 = diciembre).
 */
export function getDayAvailability(
  dayNumber,
  {
    referenceDate = new Date(),
    enforceDateLock = true,
    targetYear = 2026,
    targetMonth = 11,
  } = {}
) {
  const today = startOfLocalDay(referenceDate);
  const unlockDate = new Date(targetYear, targetMonth, dayNumber);
  const diffMs = unlockDate.getTime() - today.getTime();
  const daysUntilUnlock = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  const isDateReached = today.getTime() >= unlockDate.getTime();
  const isToday =
    today.getFullYear() === targetYear &&
    today.getMonth() === targetMonth &&
    today.getDate() === dayNumber;
  const isPast = isDateReached && !isToday;

  const isUnlocked = enforceDateLock ? isDateReached : true;

  return {
    dayNumber,
    isUnlocked,
    isDateReached,
    isToday,
    isPast,
    daysUntilUnlock: Math.max(0, daysUntilUnlock),
    unlockDateLabel: formatAdventDateLabel(dayNumber),
  };
}

/**
 * Mensaje tierno cuando el usuario intenta abrir un día futuro bloqueado.
 */
export function getLockedMessage(dayNumber, daysUntilUnlock) {
  if (daysUntilUnlock === 1) {
    return `¡Shhh! Falta solo 1 día para abrir el ${dayNumber} de diciembre ✨`;
  }
  if (daysUntilUnlock > 1) {
    return `Aún es secreto... Esta sorpresa se desbloquea el ${dayNumber} de diciembre (en ${daysUntilUnlock} días) 💌`;
  }
  return `Esta sorpresa se abre el ${dayNumber} de diciembre ✨`;
}
