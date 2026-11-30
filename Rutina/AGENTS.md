# AGENTS.md — Guía para agentes de IA

Leé primero `SPEC.md`. Este archivo describe cómo está organizado el código y qué reglas respetar.

## Comandos
- `npm install` — instalar dependencias
- `npm run dev` — servidor de desarrollo
- `npm test` — tests (Vitest)
- `npm run build` — chequeo de tipos + build de producción

## Estructura
- `src/types.ts` — modelo de datos (`Habit`, `HabitInput`, `HabitFilter`).
- `src/lib/` — lógica de negocio **pura** (sin React ni DOM):
  - `dates.ts` — fechas como claves locales `YYYY-MM-DD`.
  - `habits.ts` — racha, filtros, progreso semanal, toggle.
  - `validation.ts` — validación de los datos de un hábito.
  - `storage.ts` — lectura/escritura en localStorage, tolerante a datos corruptos.
- `src/hooks/` — estado con hooks (`useHabits`, `useToday`).
- `src/components/` — componentes chicos en PascalCase, sin lógica de negocio.

## Reglas
- TypeScript estricto, sin `any`.
- Toda lógica nueva va en `src/lib/` como función pura y con tests (`*.test.ts` al lado).
- Estilos solo con clases de Tailwind, mobile-first.
- No agregar dependencias sin avisar. Nada de backend ni servicios externos.
- Las fechas se guardan siempre como `YYYY-MM-DD` en hora local.
- Regla de racha: días consecutivos hasta hoy; si hoy no está marcado se cuenta desde ayer.
