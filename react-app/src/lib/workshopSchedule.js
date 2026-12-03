const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;
const SESSION_WEEKDAYS = new Set([0, 2]); // 0 = Sunday, 2 = Tuesday
const SESSION_START_HOUR_IST = 11;
const SESSION_START_MINUTE_IST = 0;
const CLOSE_OFFSET_MINUTES = 60; // Registration closes 1 hour before (10:00 AM IST)

/**
 * Computes the next upcoming Sunday or Tuesday workshop session in IST (UTC+05:30).
 * Registration closes at 10:00 AM IST for the 11:00 AM IST session; once closed,
 * it automatically advances to the following Sunday or Tuesday.
 */
export function getNextWorkshopSchedule(nowMs = Date.now()) {
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const baseYear = istNow.getUTCFullYear();
  const baseMonth = istNow.getUTCMonth();
  const baseDay = istNow.getUTCDate();

  for (let offsetDays = 0; offsetDays <= 7; offsetDays++) {
    const candidateIst = new Date(Date.UTC(baseYear, baseMonth, baseDay + offsetDays));
    if (!SESSION_WEEKDAYS.has(candidateIst.getUTCDay())) continue;

    const sessionStartMs =
      Date.UTC(
        candidateIst.getUTCFullYear(),
        candidateIst.getUTCMonth(),
        candidateIst.getUTCDate(),
        SESSION_START_HOUR_IST,
        SESSION_START_MINUTE_IST,
        0,
        0
      ) - IST_OFFSET_MS;

    const registrationClosesMs = sessionStartMs - CLOSE_OFFSET_MINUTES * 60 * 1000;

    if (registrationClosesMs > nowMs) {
      return { sessionStartMs, registrationClosesMs };
    }
  }

  // Unreachable fallback (every 7-day window contains Sunday and Tuesday)
  return { sessionStartMs: NaN, registrationClosesMs: NaN };
}

export function timestampWithTimezone(value) {
  if (!value || !/(Z|[+-][0-9]{2}:[0-9]{2})$/i.test(value)) return NaN;
  return Date.parse(value);
}
