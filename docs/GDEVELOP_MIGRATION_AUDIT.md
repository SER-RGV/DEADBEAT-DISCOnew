# Auditoría de migración — DEADBEAT DISCO → GDevelop

**Fuente auditada:** `main` · commit `d02dd8dd30295adf5b8c64a866d6a055c58483a6`  
**Rama de trabajo:** `migration/gdevelop`  
**Fecha de auditoría:** 2026-12-01  
**Alcance aprobado:** juego completo · PC y navegador

## Resultado ejecutivo

El repositorio no contiene todavía un proyecto GDevelop. La versión activa es un juego HTML/JavaScript con motor propio basado en Canvas y un proceso de construcción que inserta módulos JavaScript dentro de un HTML monolítico. La migración será una reconstrucción progresiva en GDevelop; no se considerará migrado el juego por el mero hecho de abrir su HTML desde GDevelop o incrustarlo en un evento JavaScript.

## Inventario comprobado en `main`

| Elemento | Resultado |
|---|---:|
| Entradas del árbol Git recursivo | 4.617 |
| Archivos bajo `src/` | 34 |
| Archivos binarios/textuales bajo `assets/` | 406 |
| Tamaño agregado de `assets/` | 110.300.063 bytes |
| Recursos registrados en `assets/manifest.json` | 277 |
| Recursos previstos en ese manifiesto | 349 |
| Build activa `DEADBEAT_DISCO.html` | 5.887.127 bytes |
| Build activa `index.html` | 5.887.127 bytes |
| Base protegida del motor | `backups/DEADBEAT_DISCO_v3.3_FLOORBAG_AUDITFIX.ORIGINAL.html` · 5.006.181 bytes |
| Proyecto GDevelop existente | No localizado |
| `package.json` en la raíz | No localizado |

Los dos HTML activos tienen el mismo tamaño; la igualdad byte a byte debe volver a comprobarse localmente antes de tratarlos como duplicados.

## Arquitectura actual identificada

1. **Motor legado:** el núcleo de simulación, colisiones, enemigos, armas, economía y progresión permanece dentro de la base HTML protegida.
2. **Constructor:** `tools/build_active_html.py` parte del backup protegido, aplica adaptaciones controladas y genera `index.html` y `DEADBEAT_DISCO.html`.
3. **Módulos añadidos:** el constructor inserta módulos de arranque, registro de assets, apariencia, renderizado 2.5D, Refugio, cámara cinemática, interfaz y combate con dados.
4. **Generación de salas:** `src/room_generation/` aporta generación determinista, plantillas, población, validación, arquitectura y adaptación de salas jugables.
5. **Arte:** `assets/manifest.json` registra recursos con rutas, dimensiones, transparencia y pivotes. El inventario distingue recursos registrados de recursos aún planificados.

### Módulos insertados por el constructor

- `dd_dice_geometry.js`, `dd_combat_feel.js`, `dd_dice_rules.js`, `dd_dice_motion.js`, `dd_dice_feedback.js`, `dd_dice.js`
- `dd_boot.js`, `dd_asset_registry.js`, `dd_appearance.js`, `dd_world_renderer.js`
- `dd_refuge_record.js`, `dd_hangar_pilot.js`, `dd_prefab_world.js`, `dd_hub_layout.js`
- Materiales, orgánica, relieve y escena del vestíbulo desde `previews/vestibulo/`
- `dd_hub_live.js`, `dd_hub_range.js`, `dd_hub_system.js`, `dd_cinematic_camera.js`, `dd_opening.js`, `dd_ui_system.js`

El constructor también incorpora `src/dd_rebuild_ui.css`. Los módulos de sala se integran durante la construcción dentro del motor nativo mediante `tools/room_generation_migration.py`.

## Sistemas que deben migrarse

| Sistema | Evidencia actual | Destino GDevelop |
|---|---|---|
| Arranque, carga e intro | `DD_BOOT`, `DD_CINE`, `DD_UI` | Escenas Boot, Intro y MainMenu; eventos de transición |
| Refugio | `DD_HUB`, `DD_HUB_LAYOUT`, `DD_HUB_LIVE` | Escena Refuge, objetos, capas, colisiones y eventos de interacción |
| Movimiento del jugador | Motor legado y piloto del Refugio | Objeto Player + comportamiento/funciones reutilizables |
| Combate y armas | Simulación del motor y módulos de combate | Objetos, comportamientos y eventos; lógica determinista encapsulada |
| Dados | `dd_dice*.js`, `dd_combat_feel.js` | Sistema de combate a migrar según la implementación real de `main`; no sustituir reglas sin decisión explícita |
| Mazmorras | `src/room_generation/` y motor de salas | DungeonMap, Room, Door, Encounter y generador determinista |
| Enemigos y jefes | Motor legado y renderizador | Plantillas de objetos, FSM/behaviours y eventos |
| Arte y animaciones | `assets/manifest.json`, `docs/ANIMACIONES_INGAME.md` | Recursos GDevelop, animaciones de Sprite y pivotes revisados |
| Progresión y guardado | Variables y almacenamiento del motor | Variables globales/estructuradas y persistencia compatible |
| Audio | Motores WebAudio existentes | Audio GDevelop y eventos de estado, preservando mezcla y ownership |
| HUD, inventario y mapas | `DD_UI` y DOM legado | Capas UI y objetos GDevelop |
| Cinemáticas | `DD_CINE`, storyboard y assets | Escenas/animaciones temporizadas y transiciones |

## Riesgos y bloqueos técnicos

- **Monolito:** gran parte de la simulación no está separada en módulos independientes; hay que extraer contratos y reglas antes de reimplementarlos.
- **Dependencias implícitas:** los módulos actuales esperan globals como `window.DD_ASSETS`, `window.__DD_BRIDGE`, `DMO_MUSIC` y objetos del motor. No pueden copiarse sin adaptación a GDevelop.
- **Canvas y DOM:** los renderizadores actuales dibujan en Canvas y crean interfaces DOM. Deben sustituirse por objetos, capas y eventos nativos; no se debe superponer un segundo canvas.
- **Recursos no terminados:** 277 de 349 entradas están registradas en el manifiesto. La importación debe clasificar los 72 slots pendientes y no crear rutas ficticias.
- **Pivotes y colisiones:** los recursos incluyen pivotes distintos; las máscaras de colisión deben definirse por tipo de objeto y no deducirse solo del tamaño PNG.
- **Rendimiento:** los assets suman unos 110 MB bajo `assets/`, además de arte fuente en otras carpetas. Se necesita carga por escena/sector y no precargar todo en el arranque.
- **Guardado:** cambiar el origen de almacenamiento puede romper compatibilidad con partidas HTML. Debe diseñarse una migración versionada de datos.
- **Audio:** WebAudio personalizado puede tener reglas de autoplay/ownership diferentes en navegador y exportación de escritorio.
- **Pruebas:** la evidencia de QA del motor HTML no valida la versión GDevelop. Cada sistema debe obtener pruebas equivalentes propias.

## Decisión arquitectónica de migración

- GDevelop será el runtime y el contenedor del juego.
- Se usarán escenas y objetos nativos, eventos visuales, comportamientos y extensiones JavaScript reutilizables.
- JavaScript se reservará para algoritmos complejos y deterministas (por ejemplo, generación procedural), expuestos a GDevelop mediante interfaces pequeñas.
- No se incrustará el motor HTML completo en un único evento JavaScript, iframe o canvas externo.
- No se modificarán `main`, el HTML activo ni los backups durante esta migración.
- Las reglas de juego se migrarán con pruebas de paridad antes de retirar el sistema anterior.

## Estado de esta entrega

- [x] Auditoría del árbol y estructura principal de `main`.
- [x] Identificación del constructor y de la base HTML protegida.
- [x] Inventario inicial de módulos y recursos.
- [x] Creación de rama aislada y proyecto GDevelop inicial.
- [ ] Validación de apertura del proyecto en el editor GDevelop.
- [ ] Paridad funcional de los sistemas.
- [ ] Importación y comprobación de todos los recursos.
- [ ] Builds de PC y navegador.

**Importante:** esta auditoría es estática sobre el contenido accesible de GitHub. No afirma que se haya ejecutado el proyecto GDevelop ni que se haya validado visualmente en el editor.
