import express from 'express';
import { habitsController } from './controllers/habitsController';
import { HabitsService } from './services/habitsService';
import type { HabitsRepository } from './repositories/habitsRepository';

/** Arma la app inyectando el repositorio, así los tests pueden usar uno en memoria. */
export function createApp(repository: HabitsRepository) {
  const app = express();
  app.use(express.json());
  app.use('/api/habits', habitsController(new HabitsService(repository)));
  return app;
}
