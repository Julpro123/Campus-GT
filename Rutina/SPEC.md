# Rutina — SPEC

**Objetivo.** App web para registrar hábitos diarios y sostener la constancia mediante rachas y una vista de progreso semanal. Sin backend ni login: los datos se guardan localmente en el navegador.

**Usuario.** Una persona que quiere construir 3–10 hábitos y revisarlos una o dos veces por día desde el celular o la compu.

**Funcionalidades.**
1. Crear un hábito (nombre, color, frecuencia objetivo semanal).
2. Marcar/desmarcar como hecho el hábito en el día actual.
3. Editar un hábito existente.
4. Eliminar un hábito.
5. Ver la racha (días consecutivos cumplidos) de cada hábito.
6. Filtrar hábitos por estado del día (pendientes / completados).
7. Vista de progreso de los últimos 7 días por hábito.

**Datos (Habit).** `id: string`, `nombre: string`, `color: string`, `frecuenciaObjetivo: number`, `fechaCreacion: fecha`, `registros: fecha[]`, `archivado: boolean`.

**Restricciones.**
- SPA responsive, mobile-first.
- Persistencia con localStorage (sin base de datos ni servidor).
- Sin cuentas de usuario ni datos personales.
- Debe funcionar offline una vez cargada.
- Estado y lógica claros; componentes chicos y testeables.

**Tecnología.** React 18 + Vite + TypeScript + Tailwind CSS. Tests con Vitest.
