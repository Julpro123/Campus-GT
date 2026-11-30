import type { HabitFilter } from '../types';

const OPTIONS: { value: HabitFilter; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'pendientes', label: 'Pendientes' },
  { value: 'completados', label: 'Completados' },
];

interface Props {
  value: HabitFilter;
  onChange: (filter: HabitFilter) => void;
}

export function FilterTabs({ value, onChange }: Props) {
  return (
    <div role="tablist" className="flex rounded-lg bg-slate-200 p-1 text-sm">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          role="tab"
          type="button"
          aria-selected={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 rounded-md px-3 py-1.5 ${
            value === opt.value ? 'bg-white font-medium text-slate-900 shadow-sm' : 'text-slate-600'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
