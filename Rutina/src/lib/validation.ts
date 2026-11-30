import type { HabitInput } from '../types';

export const HABIT_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];
export const MAX_NOMBRE_LENGTH = 40;

/** Valores tal como vienen del formulario (la frecuencia llega como texto del input). */
export interface HabitFormValues {
  nombre: string;
  color: string;
  frecuencia: string;
}

export type ValidationResult = { ok: true; value: HabitInput } | { ok: false; error: string };

/** Valida y normaliza los datos del formulario de hábito. Devuelve el primer error encontrado. */
export function validateHabitInput({ nombre, color, frecuencia }: HabitFormValues): ValidationResult {
  const n = nombre.trim();
  if (n === '') return { ok: false, error: 'El nombre no puede estar vacío.' };
  if (n.length > MAX_NOMBRE_LENGTH) {
    return { ok: false, error: `El nombre no puede superar los ${MAX_NOMBRE_LENGTH} caracteres.` };
  }

  const f = Number(frecuencia);
  if (!Number.isInteger(f) || f < 1 || f > 7) {
    return { ok: false, error: 'La frecuencia debe ser un número entero entre 1 y 7.' };
  }

  if (!HABIT_COLORS.includes(color)) return { ok: false, error: 'Elegí un color válido.' };

  return { ok: true, value: { nombre: n, color, frecuenciaObjetivo: f } };
}
