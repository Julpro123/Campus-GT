import type { DateKey, Habit } from '../types';
import { weeklyProgress } from '../lib/habits';
import { weekdayInitial } from '../lib/dates';

interface Props {
  habit: Habit;
  today: DateKey;
}

export function WeeklyProgress({ habit, today }: Props) {
  const days = weeklyProgress(habit, today);
  const doneCount = days.filter((d) => d.done).length;

  return (
    <div className="flex items-center gap-3">
      <ol className="flex gap-1" aria-label="Últimos 7 días">
        {days.map(({ day, done }) => (
          <li key={day} className="flex flex-col items-center gap-0.5">
            <span
              title={`${day}: ${done ? 'hecho' : 'no hecho'}`}
              className="h-4 w-4 rounded"
              style={{ backgroundColor: done ? habit.color : '#e2e8f0' }}
            />
            <span className={`text-[10px] ${day === today ? 'font-bold text-slate-800' : 'text-slate-400'}`}>
              {weekdayInitial(day)}
            </span>
          </li>
        ))}
      </ol>
      <span className="text-xs text-slate-500">
        {doneCount}/{habit.frecuenciaObjetivo} esta semana
      </span>
    </div>
  );
}
