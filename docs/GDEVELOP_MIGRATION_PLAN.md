# Plan de migración completa a GDevelop

## Objetivo

Reconstruir DEADBEAT DISCO como proyecto GDevelop editable, con destino inicial PC y navegador, usando `main` como fuente de referencia y preservando el repositorio original.

## Reglas de trabajo

1. Fuente inmutable: `main` y sus backups.
2. Toda implementación se realiza en `migration/gdevelop`.
3. Cada fase produce una escena o sistema ejecutable, pruebas y evidencia.
4. No declarar un sistema migrado hasta probar su comportamiento en GDevelop.
5. No eliminar la versión HTML: se conserva como referencia de paridad y fallback.
6. No convertir el HTML completo en un bloque JavaScript monolítico.
7. No sustituir reglas de combate o progresión sin una decisión explícita y una prueba comparativa.

## Fases

### Fase 00 — Auditoría y fundación (actual)
- Auditar motor, constructor, módulos, assets y contratos.
- Crear proyecto GDevelop con escenas iniciales.
- Definir estructura de carpetas, convenciones y matriz de paridad.
- Validar JSON del proyecto y apertura en el editor.

**Criterio de salida:** proyecto reconocido por GDevelop; árbol de escenas y convenciones documentados.

### Fase 01 — Catálogo y pipeline de recursos
- Convertir `assets/manifest.json` a un inventario compatible con el proyecto.
- Importar recursos por lotes conservando IDs, rutas, dimensiones, pivotes y transparencia.
- Separar recursos de runtime de fuentes de arte y evidencias.
- Crear animaciones Sprite para protagonista, enemigos, jefes, efectos y UI.
- Verificar recursos faltantes y los 72 slots planificados.

**Criterio de salida:** inventario de importación sin rutas rotas; muestras visuales y animaciones reproducibles.

### Fase 02 — Flujo de arranque, menú e interfaz
- Boot, Loading, Intro, MainMenu, Options, SaveSlots y Results.
- Navegación teclado/ratón/mando y accesibilidad.
- HUD, minimapa, atlas, inventario y ventanas modales.

**Criterio de salida:** navegación completa sin iniciar partida accidentalmente y sin errores de consola.

### Fase 03 — Jugador y mundo
- Player, estados de animación, orientación, movimiento, dash y colisiones.
- Cámara, profundidad/isometría y orden de dibujo.
- Refugio con geometría, mobiliario, estaciones y NPC.
- Interacciones y transición de descenso.

**Criterio de salida:** recorrido completo del Refugio con controles, colisiones y transiciones.

### Fase 04 — Combate y armas
- Aim, ataque, carga/liberación, esquiva, proyectiles/impactos y daño.
- Armas, atributos, estados y efectos.
- Dados y sinergias de la implementación de `main`, con su física y feedback.
- Enemigos, telegráficos, IA, jefes y encuentros.

**Criterio de salida:** combate jugable y pruebas de paridad de daño, cadencia, alcance, estados y encuentros.

### Fase 05 — Generación de mazmorras
- Adaptar el generador determinista de `src/room_generation/`.
- Grafo de salas, puertas, tipos, plantillas, props, spawns y recompensas.
- Semillas reproducibles y validación de conectividad/seguridad.
- Nueve círculos y Núcleo Final.

**Criterio de salida:** misma semilla produce el mismo mapa; todas las rutas obligatorias son alcanzables y las salas son jugables.

### Fase 06 — Progresión y persistencia
- Inventario, economía, desbloqueos, logros y registros.
- Variables globales estructuradas y versión de save.
- Importador de partidas HTML cuando sea técnicamente viable.
- Recuperación de partidas corruptas y migración de versiones.

**Criterio de salida:** ciclo de guardar/cargar y regresión de datos.

### Fase 07 — Audio, cinemáticas y pulido
- Música por estado/sala/jefe, SFX y mezcla.
- Intro, descenso, cambios de círculo, victoria y derrota.
- VFX, feedback, accesibilidad y rendimiento.

**Criterio de salida:** flujo audiovisual validado en PC y navegador.

### Fase 08 — QA y publicación
- Matriz de resoluciones, navegadores y dispositivos de entrada.
- Pruebas de campaña, guardado, rendimiento y carga de recursos.
- Exportación PC y web.
- Paquete de release y documentación de operación.

**Criterio de salida:** build reproducible y checklist de publicación completo.

## Matriz de paridad obligatoria

Por cada sistema se registrará:
- comportamiento de referencia en HTML;
- escena/objetos/eventos GDevelop que lo sustituyen;
- reglas y valores que deben conservarse;
- pruebas automáticas/manuales;
- estado: pendiente, en curso, bloqueado o validado;
- diferencias aprobadas.

## Organización propuesta

```
gdevelop/
  README.md
  game.json
  docs/
    MIGRATION_AUDIT.md
    MIGRATION_PLAN.md
    ASSET_MAPPING.md
  assets/                 # recursos importados y validados por lotes
  extensions/             # funciones/behaviours JS reutilizables
  scripts/                # lógica pura y determinista compartida
  tests/
```

El proyecto inicial se mantiene deliberadamente ligero: no copia todavía los 110 MB de assets ni afirma tener mecánicas migradas. La importación masiva comenzará tras validar el proyecto en el editor y cerrar el mapeo de recursos.
