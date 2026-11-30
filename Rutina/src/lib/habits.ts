import type { DateKey, Habit, HabitFilter, HabitInput } from '../types';
import { addDays, lastNDays } from './dates';

export function isDoneOn(habit: Habit, day: DateKey): boolean {
  return habit.registros.includes(day);
}

/**
 * Días consecutivos cumplidos hasta hoy.
 * Si hoy todavía no se marcó, la racha se cuenta desde ayer (no se pierde hasta que termina el día).
 */
export function calculateStreak(registros: DateKey[], today: DateKey): number {
  const days = new Set(registros);
  let cursor = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function filterHabits(habits: Habit[], filter: HabitFilter, today: DateKey): Habit[] {
  const visible = habits.filter((h) => !h.archivado);
  switch (filter) {
    case 'pendientes':
      return visible.filter((h) => !isDoneOn(h, today));
    case 'completados':
      return visible.filter((h) => isDoneOn(h, today));
    default:
      return visible;
  }
}

export interface DayProgress {
  day: DateKey;
  done: boolean;
}

export function weeklyProgress(habit: Habit, today: DateKey): DayProgress[] {
  return lastNDays(today, 7).map((day) => ({ day, done: isDoneOn(habit, day) }));
}

/** Marca o desmarca el día indicado, devolviendo un hábito nuevo. */
export function toggleDay(habit: Habit, day: DateKey): Habit {
  const registros = isDoneOn(habit, day)
    ? habit.registros.filter((d) => d !== day)
    : [...habit.registros, day].sort();
  return { ...habit, registros };
}

export function createHabit(input: HabitInput, id: string, today: DateKey): Habit {
  return {
    id,
    nombre: input.nombre.trim(),
    color: input.color,
    frecuenciaObjetivo: input.frecuenciaObjetivo,
    fechaCreacion: today,
    registros: [],
    archivado: false,
  };
}
