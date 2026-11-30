import { useState } from 'react';
import type { HabitFilter } from './types';
import { filterHabits, isDoneOn } from './lib/habits';
import { useHabits } from './hooks/useHabits';
import { useToday } from './hooks/useToday';
import { HabitForm } from './components/HabitForm';
import { HabitItem } from './components/HabitItem';
import { FilterTabs } from './components/FilterTabs';
import { EmptyState } from './components/EmptyState';

const EMPTY_MESSAGES: Record<HabitFilter, { title: string; description: string }> = {
  todos: { title: 'Todavía no hay hábitos', description: 'Creá tu primer hábito con el formulario de arriba.' },
  pendientes: { title: '¡Nada pendiente!', description: 'Completaste todos tus hábitos de hoy.' },
  completados: { title: 'Ningún hábito completado hoy', description: 'Marcá un hábito cuando lo hagas.' },
};

export default function App() {
  const { habits, addHabit, updateHabit, deleteHabit, toggleToday } = useHabits();
  const today = useToday();
  const [filter, setFilter] = useState<HabitFilter>('todos');

  const active = habits.filter((h) => !h.archivado);
  const doneToday = active.filter((h) => isDoneOn(h, today)).length;
  const visible = filterHabits(habits, filter, today);
  const empty = active.length === 0 ? EMPTY_MESSAGES.todos : EMPTY_MESSAGES[filter];

  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-6 sm:py-10">
      <header className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Rutina</h1>
        {active.length > 0 && (
          <p className="text-sm text-slate-500">
            Hoy: {doneToday}/{active.length}
          </p>
        )}
      </header>

      <HabitForm submitLabel="Agregar hábito" onSubmit={addHabit} />

      {active.length > 0 && <FilterTabs value={filter} onChange={setFilter} />}

      {visible.length === 0 ? (
        <EmptyState {...empty} />
      ) : (
        <ul className="space-y-3">
          {visible.map((habit) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              today={today}
              onToggle={toggleToday}
              onUpdate={updateHabit}
              onDelete={deleteHabit}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
