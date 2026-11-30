import { describe, expect, it } from 'vitest';
import type { Habit } from '../types';
import { calculateStreak, filterHabits, toggleDay, weeklyProgress } from './habits';
import { addDays, lastNDays } from './dates';

const TODAY = '2026-11-11';

const habit = (overrides: Partial<Habit> = {}): Habit => ({
  id: '1',
  nombre: 'Leer',
  color: '#22c55e',
  frecuenciaObjetivo: 7,
  fechaCreacion: '2026-11-01',
  registros: [],
  archivado: false,
  ...overrides,
});

describe('dates', () => {
  it('suma días cruzando meses y años', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('lastNDays devuelve 7 días terminando hoy', () => {
    const days = lastNDays(TODAY, 7);
    expect(days).toHaveLength(7);
    expect(days[0]).toBe('2026-11-05');
    expect(days[6]).toBe(TODAY);
  });
});

describe('calculateStreak', () => {
  it('es 0 sin registros', () => {
    expect(calculateStreak([], TODAY)).toBe(0);
  });

  it('cuenta días consecutivos incluyendo hoy', () => {
    expect(calculateStreak(['2026-11-09', '2026-11-10', '2026-11-11'], TODAY)).toBe(3);
  });

  it('si hoy no está marcado, la racha sigue viva desde ayer', () => {
    expect(calculateStreak(['2026-11-09', '2026-11-10'], TODAY)).toBe(2);
  });

  it('se reinicia al saltear un día', () => {
    expect(calculateStreak(['2026-11-07', '2026-11-08', '2026-11-10', '2026-11-11'], TODAY)).toBe(2);
    expect(calculateStreak(['2026-11-08', '2026-11-09'], TODAY)).toBe(0);
  });

  it('no depende del orden ni de duplicados', () => {
    expect(calculateStreak(['2026-11-11', '2026-11-10', '2026-11-11'], TODAY)).toBe(2);
  });
});

describe('filterHabits', () => {
  const hecho = habit({ id: 'a', registros: [TODAY] });
  const pendiente = habit({ id: 'b' });
  const archivado = habit({ id: 'c', archivado: true });
  const all = [hecho, pendiente, archivado];

  it('todos excluye archivados', () => {
    expect(filterHabits(all, 'todos', TODAY).map((h) => h.id)).toEqual(['a', 'b']);
  });

  it('pendientes devuelve los no marcados hoy', () => {
    expect(filterHabits(all, 'pendientes', TODAY).map((h) => h.id)).toEqual(['b']);
  });

  it('completados devuelve los marcados hoy', () => {
    expect(filterHabits(all, 'completados', TODAY).map((h) => h.id)).toEqual(['a']);
  });

  it('lista vacía no rompe', () => {
    expect(filterHabits([], 'pendientes', TODAY)).toEqual([]);
  });
});

describe('toggleDay', () => {
  it('marca y desmarca sin mutar el original', () => {
    const original = habit();
    const marcado = toggleDay(original, TODAY);
    expect(marcado.registros).toEqual([TODAY]);
    expect(original.registros).toEqual([]);
    expect(toggleDay(marcado, TODAY).registros).toEqual([]);
  });
});

describe('weeklyProgress', () => {
  it('marca los días hechos de los últimos 7', () => {
    const progress = weeklyProgress(habit({ registros: ['2026-11-05', TODAY, '2026-10-01'] }), TODAY);
    expect(progress.filter((d) => d.done).map((d) => d.day)).toEqual(['2026-11-05', TODAY]);
  });
});
