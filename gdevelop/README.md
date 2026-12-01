# DEADBEAT DISCO — GDevelop

Proyecto nativo GDevelop 5.6 para PC y navegador. Fuente de referencia: `main`; implementación en `migration/gdevelop`.

## Decisiones aprobadas
- Combate de acción directa, sin dados como mecánica principal.
- Protagonista en solitario, sin compañeros de IA.
- Mazmorras híbridas: salas autorales con conexiones, rotaciones y encuentros procedurales reproducibles por semilla.

## Abrir
1. Clona el repositorio y cambia a `migration/gdevelop`.
2. Abre GDevelop y selecciona **Abrir proyecto**.
3. Abre `gdevelop/game.json`.
4. Ejecuta la previsualización con F5.

## Controles de la vertical slice
- WASD / flechas: movimiento.
- Ratón izquierdo o Espacio: ataque cuerpo a cuerpo.
- E: descender desde el Refugio.
- Ratón/Intro: avanzar por menús.

## Tests del generador
Requiere Node.js 20 o superior:
```bash
cd gdevelop
npm test
```
No hay dependencias npm externas.

## Estado
El proyecto incluye siete escenas, recursos reales y una primera implementación de movimiento, persecución enemiga y ataque cuerpo a cuerpo. El generador híbrido es un módulo determinista independiente con tests. Su integración directa en la escena Dungeon y la validación en el editor siguen pendientes.

No se incrusta el HTML original dentro de GDevelop. La build HTML se conserva como referencia para las pruebas de paridad. La migración completa todavía requiere armas, jefes, más enemigos, salas, inventario, progresión, guardado, audio, cinemáticas y QA.
