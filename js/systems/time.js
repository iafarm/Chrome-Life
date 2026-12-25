const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/**
 * Display-only time derivations for Task 1.
 * This module does not advance time or evaluate schedules.
 */
export function getWeekday(day) {
  const index = (((day - 1) % WEEKDAYS.length) + WEEKDAYS.length) % WEEKDAYS.length;
  return WEEKDAYS[index];
}

export function formatClock(timeMinutes) {
  const normalized = ((timeMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function getPeriodLabel(timeMinutes) {
  const normalized = ((timeMinutes % (24 * 60)) + 24 * 60) % (24 * 60);

  if (normalized >= 20 * 60 || normalized < 2 * 60) {
    return "Night";
  }

  if (normalized >= 13 * 60) {
    return "Afternoon";
  }

  if (normalized >= 8 * 60) {
    return "Morning";
  }

  return "Off-screen";
}
