import { useState } from 'react';
import type { DateKey, Habit, HabitInput } from '../types';
import { calculateStreak, isDoneOn } from '../lib/habits';
import { HabitForm } from './HabitForm';
import { WeeklyProgress } from './WeeklyProgress';

interface Props {
  habit: Habit;
  today: DateKey;
  onToggle: (id: string) => void;
  onUpdate: (id: string, input: HabitInput) => void;
  onDelete: (id: string) => void;
}

export function HabitItem({ habit, today, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const done = isDoneOn(habit, today);
  const streak = calculateStreak(habit.registros, today);

  if (editing) {
    return (
      <li>
        <HabitForm
          initial={habit}
          submitLabel="Guardar"
          onSubmit={(input) => {
            onUpdate(habit.id, input);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`¿Eliminar "${habit.nombre}"? Se pierde su historial.`)) onDelete(habit.id);
  };

  return (
    <li className="rounded-xl border-l-4 bg-white p-4 shadow-sm" style={{ borderLeftColor: habit.color }}>
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(habit.id)}
          aria-pressed={done}
          aria-label={done ? `Desmarcar ${habit.nombre}` : `Marcar ${habit.nombre} como hecho`}
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-white transition"
          style={{ borderColor: habit.color, backgroundColor: done ? habit.color : 'transparent' }}
        >
          {done && '✓'}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className={`truncate font-medium ${done ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
              {habit.nombre}
            </h3>
            <span className="shrink-0 text-sm text-slate-600" title="Días consecutivos">
              🔥 {streak}
            </span>
          </div>
          <div className="mt-2">
            <WeeklyProgress habit={habit} today={today} />
          </div>
          <div className="mt-2 flex gap-3 text-xs">
            <button type="button" onClick={() => setEditing(true)} className="text-slate-500 hover:text-slate-900">
              Editar
            </button>
            <button type="button" onClick={handleDelete} className="text-red-500 hover:text-red-700">
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
