import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import type { Habit } from '../../../src/types';
import { JsonFileHabitsRepository } from './habitsRepository';

const habit = (id: string, nombre: string): Habit => ({
  id,
  nombre,
  color: '#22c55e',
  frecuenciaObjetivo: 5,
  fechaCreacion: '2026-11-01',
  registros: [],
  archivado: false,
});

let file: string;

beforeEach(async () => {
  file = join(await mkdtemp(join(tmpdir(), 'rutina-')), 'habits.json');
});

describe('JsonFileHabitsRepository', () => {
  it('si el archivo no existe, devuelve una lista vacía', async () => {
    expect(await new JsonFileHabitsRepository(file).findAll()).toEqual([]);
  });

  it('guarda y vuelve a leer los hábitos', async () => {
    const repo = new JsonFileHabitsRepository(file);
    await repo.save(habit('1', 'Leer'));
    await repo.save(habit('2', 'Meditar'));
    expect((await repo.findAll()).map((h) => h.nombre)).toEqual(['Leer', 'Meditar']);
  });

  it('con el archivo dañado, falla y NO sobrescribe los datos existentes', async () => {
    const dañado = '[{"id":"1","nombre":"Leer"},';
    await writeFile(file, dañado);
    const repo = new JsonFileHabitsRepository(file);

    await expect(repo.save(habit('2', 'Nuevo'))).rejects.toThrow();
    expect(await readFile(file, 'utf-8')).toBe(dañado);
  });

  it('si el JSON es válido pero no es una lista, falla', async () => {
    await writeFile(file, '{"nombre":"Leer"}');
    await expect(new JsonFileHabitsRepository(file).findAll()).rejects.toThrow('no contiene una lista');
  });
});
