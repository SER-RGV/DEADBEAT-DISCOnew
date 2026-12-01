# Mapeo de assets — HTML → GDevelop

## Fuente de datos

- Manifiesto runtime: `assets/manifest.json`.
- Recursos contabilizados bajo `assets/`: 406 archivos, 110.300.063 bytes.
- Manifiesto: 277 recursos registrados de 349 planificados.
- Diferencia actual: 72 slots planificados sin registro runtime.

## Categorías

El manifiesto contiene categorías como logos, UI, cinemáticas, retratos, personajes, props, suelos, muros, enemigos, jefes, armas, efectos y recursos del Refugio. La importación se hará por categoría y por prioridad de escena.

## Reglas de conversión

1. Conservar el ID del manifiesto como nombre lógico del recurso.
2. Conservar ruta relativa, dimensiones y formato.
3. Conservar transparencia y pivote:
   - `bottom-center`: personajes y props apoyados en suelo.
   - `center`: armas, emblemas, iconos y VFX.
   - `top-left`: tiles/materiales.
4. No convertir spritesheet sin identificar primero su orden de frames y duración.
5. Las máscaras de colisión se definen en GDevelop por entidad, no se heredan automáticamente del rectángulo de imagen.
6. Los recursos de arte fuente en `ART_ASSETS/` no se copian al runtime si ya existe un derivado aprobado en `assets/`.
7. No reemplazar archivos ni normalizar nombres durante la primera importación.

## Prioridad de importación

1. Boot/menu: logotipo, fondos, emblemas y UI.
2. Refugio: protagonista, suelos, paredes, props, estaciones y NPC.
3. Gameplay: tiles de círculos, puertas, props, jugador y enemigos.
4. Combate: armas, proyectiles, impactos, dados y efectos.
5. Jefes/cinemáticas: retratos, key art, secuencias y fondos.
6. HUD/atlas/mapa/vestuario: iconos, retratos y elementos de interfaz.

## Verificaciones

- [ ] 277 entradas registradas resueltas a archivo existente.
- [ ] 72 entradas planificadas clasificadas (pendiente, archivada o disponible).
- [ ] Dimensiones reales contrastadas con manifiesto.
- [ ] Transparencia y pivote revisados.
- [ ] Animaciones con frames y tiempos identificados.
- [ ] Tamaño total por escena y estrategia de carga comprobados.
