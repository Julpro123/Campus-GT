import { useEffect, useState } from 'react';
import type { Habit, HabitInput } from '../types';
import { createHabit, toggleDay } from '../lib/habits';
import { loadHabits, saveHabits } from '../lib/storage';
import { toDateKey } from '../lib/dates';

function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(loadHabits);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const addHabit = (input: HabitInput) =>
    setHabits((prev) => [...prev, createHabit(input, newId(), toDateKey(new Date()))]);

  const updateHabit = (id: string, input: HabitInput) =>
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...input, nombre: input.nombre.trim() } : h)),
    );

  const deleteHabit = (id: string) => setHabits((prev) => prev.filter((h) => h.id !== id));

  const toggleToday = (id: string) => {
    const today = toDateKey(new Date());
    setHabits((prev) => prev.map((h) => (h.id === id ? toggleDay(h, today) : h)));
  };

  return { habits, addHabit, updateHabit, deleteHabit, toggleToday };
}
