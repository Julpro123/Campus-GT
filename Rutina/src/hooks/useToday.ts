import { useEffect, useState } from 'react';
import type { DateKey } from '../types';
import { toDateKey } from '../lib/dates';

/** Fecha de hoy que se actualiza sola si la app queda abierta al pasar la medianoche. */
export function useToday(): DateKey {
  const [today, setToday] = useState(() => toDateKey(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setToday(toDateKey(new Date())), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return today;
}
