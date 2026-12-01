# DEADBEAT DISCO — Proyecto GDevelop

Este directorio contiene la reconstrucción nativa de DEADBEAT DISCO para GDevelop. La fuente de referencia es la rama `main` del repositorio; el trabajo se realiza en `migration/gdevelop`.

## Abrir

1. Instala/abre GDevelop.
2. Selecciona **Abrir proyecto**.
3. Abre `game.json` de este directorio.
4. La escena inicial es `Boot`.

El proyecto se ha creado como andamiaje editable. No representa todavía la migración jugable completa.

## Escenas iniciales

- `Boot`: punto de entrada y estado de carga.
- `MainMenu`: menú y navegación.
- `Intro`: secuencia de apertura.
- `Refuge`: Refugio y estaciones.
- `Dungeon`: mapa y salas.
- `Combat`: combate y encuentros.
- `Results`: victoria, derrota y recompensas.

## Arquitectura

- Escenas, objetos, capas y eventos de GDevelop para runtime y presentación.
- Eventos externos para sistemas reutilizables.
- Extensiones JavaScript para lógica de dominio que requiera código.
- Scripts puros para generación determinista y utilidades testeables.
- Assets importados por lotes desde el manifiesto original.

No se carga el HTML original dentro del proyecto ni se mantiene un segundo canvas externo.

## Estado

Fase 00: auditoría y scaffold creados. La apertura en el editor GDevelop y la validación runtime aún requieren prueba manual en GDevelop.
