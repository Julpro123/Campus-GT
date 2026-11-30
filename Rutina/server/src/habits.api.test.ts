import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from './app';
import { InMemoryHabitsRepository } from './repositories/habitsRepository';

let server: Server;
let baseUrl: string;

beforeEach(async () => {
  server = createApp(new InMemoryHabitsRepository()).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://localhost:${(server.address() as AddressInfo).port}/api/habits`;
});

afterEach(() => {
  server.close();
});

const post = (body: unknown) =>
  fetch(baseUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

describe('POST /api/habits', () => {
  it('crea un hábito válido y devuelve 201', async () => {
    const res = await post({ nombre: '  Leer ', color: '#22c55e', frecuenciaObjetivo: 5 });
    expect(res.status).toBe(201);
    const habit = await res.json();
    expect(habit).toMatchObject({ nombre: 'Leer', color: '#22c55e', frecuenciaObjetivo: 5, registros: [], archivado: false });
    expect(typeof habit.id).toBe('string');
  });

  it('el hábito creado aparece en GET /api/habits', async () => {
    await post({ nombre: 'Meditar', color: '#3b82f6', frecuenciaObjetivo: 7 });
    const habits = await (await fetch(baseUrl)).json();
    expect(habits.map((h: { nombre: string }) => h.nombre)).toEqual(['Meditar']);
  });

  it('rechaza nombre vacío con 400', async () => {
    const res = await post({ nombre: '   ', color: '#22c55e', frecuenciaObjetivo: 5 });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'El nombre no puede estar vacío.' });
  });

  it('rechaza campos faltantes o de tipo incorrecto con 400', async () => {
    const res = await post({ nombre: 'Leer', frecuenciaObjetivo: '5' });
    expect(res.status).toBe(400);
  });

  it('rechaza frecuencia fuera de rango (límite 8) con 400', async () => {
    const res = await post({ nombre: 'Leer', color: '#22c55e', frecuenciaObjetivo: 8 });
    expect(res.status).toBe(400);
  });

  it('no guarda nada si la validación falla', async () => {
    await post({ nombre: '', color: '#22c55e', frecuenciaObjetivo: 5 });
    expect(await (await fetch(baseUrl)).json()).toEqual([]);
  });
});
