import type { DateKey } from '../types';

const pad = (n: number): string => String(n).padStart(2, '0');

/** Convierte una fecha a su clave local YYYY-MM-DD. */
export function toDateKey(date: Date): DateKey {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Interpreta una clave YYYY-MM-DD como fecha local (mediodía, para evitar saltos por DST). */
export function fromDateKey(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

/** Devuelve la clave del día desplazado `days` días respecto de `key`. */
export function addDays(key: DateKey, days: number): DateKey {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** Los últimos `count` días terminando en `today`, del más viejo al más nuevo. */
export function lastNDays(today: DateKey, count: number): DateKey[] {
  return Array.from({ length: count }, (_, i) => addDays(today, i - (count - 1)));
}

const WEEKDAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export function weekdayInitial(key: DateKey): string {
  return WEEKDAYS[fromDateKey(key).getDay()];
}
