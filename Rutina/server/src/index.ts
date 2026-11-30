import { fileURLToPath } from 'node:url';
import { createApp } from './app';
import { JsonFileHabitsRepository } from './repositories/habitsRepository';

const PORT = Number(process.env.PORT ?? 3000);
const dataFile = fileURLToPath(new URL('../data/habits.json', import.meta.url));

createApp(new JsonFileHabitsRepository(dataFile)).listen(PORT, () => {
  console.log(`Rutina API escuchando en http://localhost:${PORT}`);
});
