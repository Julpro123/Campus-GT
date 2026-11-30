import { Router, type Request, type Response } from 'express';
import { HabitsService, ValidationError } from '../services/habitsService';

/** Recibe las peticiones HTTP, llama al Service y traduce el resultado a códigos de estado. */
export function habitsController(service: HabitsService): Router {
  const router = Router();

  router.get('/', async (_req: Request, res: Response) => {
    res.json(await service.listHabits());
  });

  router.post('/', async (req: Request, res: Response) => {
    try {
      res.status(201).json(await service.createHabit(req.body));
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({ error: error.message });
        return;
      }
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  });

  return router;
}
