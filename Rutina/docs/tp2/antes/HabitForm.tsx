import { useState, type FormEvent } from 'react';
import type { HabitInput } from '../types';

export const HABIT_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];

interface Props {
  initial?: HabitInput;
  submitLabel: string;
  onSubmit: (input: HabitInput) => void;
  onCancel?: () => void;
}

export function HabitForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [nombre, setNombre] = useState(initial?.nombre ?? '');
  const [color, setColor] = useState(initial?.color ?? HABIT_COLORS[3]);
  const [frecuencia, setFrecuencia] = useState(String(initial?.frecuenciaObjetivo ?? 7));
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const n = nombre.trim();
    if (n === '') {
      setError('El nombre no puede estar vacío.');
      return;
    }
    if (n.length > 40) {
      setError('El nombre no puede superar los 40 caracteres.');
      return;
    }
    const f = Number(frecuencia);
    if (!Number.isInteger(f) || f < 1 || f > 7) {
      setError('La frecuencia debe ser un número entero entre 1 y 7.');
      return;
    }
    if (!HABIT_COLORS.includes(color)) {
      setError('Elegí un color válido.');
      return;
    }
    setError(null);
    onSubmit({ nombre: n, color, frecuenciaObjetivo: f });
    if (!initial) {
      setNombre('');
      setFrecuencia('7');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl bg-white p-4 shadow-sm" noValidate>
      <div>
        <label htmlFor="nombre" className="block text-sm font-medium text-slate-700">
          Nombre
        </label>
        <input
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej: Tomar 2 litros de agua"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="frecuencia" className="block text-sm font-medium text-slate-700">
            Veces por semana
          </label>
          <input
            id="frecuencia"
            type="number"
            min={1}
            max={7}
            value={frecuencia}
            onChange={(e) => setFrecuencia(e.target.value)}
            className="mt-1 w-20 rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-500 focus:outline-none"
          />
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-slate-700">Color</legend>
          <div className="mt-1 flex gap-2">
            {HABIT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Color ${c}`}
                aria-pressed={color === c}
                onClick={() => setColor(c)}
                className={`h-7 w-7 rounded-full ${color === c ? 'ring-2 ring-slate-800 ring-offset-2' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </fieldset>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-100">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
