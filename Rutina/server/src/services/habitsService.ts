import { randomUUID } from 'node:crypto';
import type { Habit } from '../../../src/types';
import { createHabit } from '../../../src/lib/habits';
import { validateHabitInput } from '../../../src/lib/validation';
import { toDateKey } from '../../../src/lib/dates';
import type { HabitsRepository } from '../repositories/habitsRepository';

export class ValidationError extends Error {}

export class HabitsService {
  constructor(private readonly repository: HabitsRepository) {}

  listHabits(): Promise<Habit[]> {
    return this.repository.findAll();
  }

  /** Valida el cuerpo recibido y crea el hábito. Reutiliza las mismas reglas que el frontend. */
  async createHabit(body: unknown): Promise<Habit> {
    if (typeof body !== 'object' || body === null) throw new ValidationError('El cuerpo debe ser un objeto JSON.');
    const { nombre, color, frecuenciaObjetivo } = body as Record<string, unknown>;
    if (typeof nombre !== 'string' || typeof color !== 'string' || typeof frecuenciaObjetivo !== 'number') {
      throw new ValidationError('Faltan campos: nombre (texto), color (texto) y frecuenciaObjetivo (número).');
    }

    const result = validateHabitInput({ nombre, color, frecuencia: String(frecuenciaObjetivo) });
    if (!result.ok) throw new ValidationError(result.error);

    return this.repository.save(createHabit(result.value, randomUUID(), toDateKey(new Date())));
  }
}
