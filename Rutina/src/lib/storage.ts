import type { Habit } from '../types';

const STORAGE_KEY = 'rutina.habits.v1';

function isHabit(value: unknown): value is Habit {
  if (typeof value !== 'object' || value === null) return false;
  const h = value as Record<string, unknown>;
  return (
    typeof h.id === 'string' &&
    typeof h.nombre === 'string' &&
    typeof h.color === 'string' &&
    typeof h.frecuenciaObjetivo === 'number' &&
    typeof h.fechaCreacion === 'string' &&
    Array.isArray(h.registros) &&
    h.registros.every((r) => typeof r === 'string') &&
    typeof h.archivado === 'boolean'
  );
}

/** Lee los hábitos guardados. Si no hay datos o están corruptos, devuelve una lista vacía. */
export function loadHabits(): Habit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isHabit) : [];
  } catch {
    return [];
  }
}

export function saveHabits(habits: Habit[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch {
    // Almacenamiento lleno o bloqueado: la app sigue funcionando en memoria.
  }
}
