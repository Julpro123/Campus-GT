import { describe, expect, it } from 'vitest';
import { HABIT_COLORS, MAX_NOMBRE_LENGTH, validateHabitInput } from './validation';

const VERDE = HABIT_COLORS[3];
const valid = { nombre: 'Leer', color: VERDE, frecuencia: '5' };

describe('validateHabitInput', () => {
  describe('casos correctos', () => {
    it('acepta datos válidos y convierte la frecuencia a número', () => {
      expect(validateHabitInput(valid)).toEqual({
        ok: true,
        value: { nombre: 'Leer', color: VERDE, frecuenciaObjetivo: 5 },
      });
    });

    it('recorta espacios al principio y al final del nombre', () => {
      const result = validateHabitInput({ ...valid, nombre: '   Meditar  ' });
      expect(result.ok && result.value.nombre).toBe('Meditar');
    });
  });

  describe('datos inválidos', () => {
    it('rechaza nombre vacío', () => {
      expect(validateHabitInput({ ...valid, nombre: '' })).toEqual({ ok: false, error: 'El nombre no puede estar vacío.' });
    });

    it('rechaza nombre con solo espacios', () => {
      expect(validateHabitInput({ ...valid, nombre: '    ' }).ok).toBe(false);
    });

    it.each(['abc', '', '2.5', '-3'])('rechaza frecuencia no entera o no positiva: "%s"', (frecuencia) => {
      expect(validateHabitInput({ ...valid, frecuencia })).toEqual({
        ok: false,
        error: 'La frecuencia debe ser un número entero entre 1 y 7.',
      });
    });

    it('rechaza un color que no está en la paleta', () => {
      expect(validateHabitInput({ ...valid, color: '#000000' })).toEqual({ ok: false, error: 'Elegí un color válido.' });
    });

    it('con varios errores devuelve el primero (nombre)', () => {
      expect(validateHabitInput({ nombre: '', color: 'x', frecuencia: '0' })).toEqual({
        ok: false,
        error: 'El nombre no puede estar vacío.',
      });
    });
  });

  describe('casos límite', () => {
    it('acepta un nombre de exactamente 40 caracteres', () => {
      expect(validateHabitInput({ ...valid, nombre: 'a'.repeat(MAX_NOMBRE_LENGTH) }).ok).toBe(true);
    });

    it('rechaza un nombre de 41 caracteres', () => {
      expect(validateHabitInput({ ...valid, nombre: 'a'.repeat(MAX_NOMBRE_LENGTH + 1) })).toEqual({
        ok: false,
        error: 'El nombre no puede superar los 40 caracteres.',
      });
    });

    it('el largo se mide después de recortar espacios', () => {
      expect(validateHabitInput({ ...valid, nombre: `  ${'a'.repeat(MAX_NOMBRE_LENGTH)}  ` }).ok).toBe(true);
    });

    it.each(['1', '7'])('acepta los extremos de frecuencia: %s', (frecuencia) => {
      expect(validateHabitInput({ ...valid, frecuencia }).ok).toBe(true);
    });

    it.each(['0', '8'])('rechaza justo fuera del rango: %s', (frecuencia) => {
      expect(validateHabitInput({ ...valid, frecuencia }).ok).toBe(false);
    });
  });
});
