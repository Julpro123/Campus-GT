/** Fecha local en formato YYYY-MM-DD. */
export type DateKey = string;

export interface Habit {
  id: string;
  nombre: string;
  color: string;
  /** Veces por semana esperadas (1–7). */
  frecuenciaObjetivo: number;
  fechaCreacion: DateKey;
  /** Días en que se marcó como hecho. */
  registros: DateKey[];
  archivado: boolean;
}

export type HabitInput = Pick<Habit, 'nombre' | 'color' | 'frecuenciaObjetivo'>;

export type HabitFilter = 'todos' | 'pendientes' | 'completados';
