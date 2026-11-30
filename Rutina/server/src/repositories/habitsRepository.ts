import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { Habit } from '../../../src/types';

/** Acceso a datos de hábitos. El Service depende de esta interfaz, no de cómo se guarda. */
export interface HabitsRepository {
  findAll(): Promise<Habit[]>;
  save(habit: Habit): Promise<Habit>;
}

/** Guarda los hábitos en un archivo JSON. Suficiente para un solo usuario; se puede cambiar por una base de datos sin tocar el Service. */
export class JsonFileHabitsRepository implements HabitsRepository {
  constructor(private readonly filePath: string) {}

  /**
   * Si el archivo todavía no existe, no hay hábitos. Si existe pero no se puede leer o está dañado,
   * lanza un error: devolver [] haría que el próximo save() sobrescriba y borre todos los datos.
   */
  async findAll(): Promise<Habit[]> {
    let raw: string;
    try {
      raw = await readFile(this.filePath, 'utf-8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
      throw error;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error(`${this.filePath} no contiene una lista de hábitos.`);
    return parsed as Habit[];
  }

  async save(habit: Habit): Promise<Habit> {
    const habits = await this.findAll();
    habits.push(habit);
    await mkdir(dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, JSON.stringify(habits, null, 2));
    return habit;
  }
}

/** Implementación en memoria, usada en los tests. */
export class InMemoryHabitsRepository implements HabitsRepository {
  private habits: Habit[] = [];

  async findAll(): Promise<Habit[]> {
    return [...this.habits];
  }

  async save(habit: Habit): Promise<Habit> {
    this.habits.push(habit);
    return habit;
  }
}
