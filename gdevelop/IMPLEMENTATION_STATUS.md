# Estado de implementación — GDevelop

## Decisiones
- [x] Combate action
- [x] Protagonista en solitario
- [x] Mazmorras híbridas

## Implementado en esta entrega
- [x] Proyecto creado sobre formato actual de GDevelop 5.6.
- [x] Escenas Boot, MainMenu, Intro, Refuge, Dungeon, Combat y Results.
- [x] Importación de recursos reales: protagonista idle/caminar, enemigo de seguridad, suelo, muro, cabina DJ, VFX y retrato.
- [x] Movimiento top-down nativo.
- [x] Persecución básica de enemigos y daño por contacto.
- [x] Ataque manual con ratón/espacio, hitbox temporal y enfriamiento.
- [x] HUD de vida y bajas.
- [x] Generador híbrido determinista independiente.
- [x] Tests Node.js de reproducibilidad, conectividad y dimensiones.

## Pendiente
- [ ] Abrir y previsualizar `game.json` en GDevelop.
- [ ] Ajustar colisiones, pivotes, tamaño visual y cámara tras prueba real.
- [ ] Conectar el generador a la escena Dungeon.
- [ ] Importar el resto del catálogo de recursos y animaciones.
- [ ] Reconstruir Refugio, estaciones y NPC.
- [ ] Migrar arsenal, arquetipos de enemigos y jefes.
- [ ] Migrar inventario, economía, progresión y guardado.
- [ ] Migrar audio y cinemáticas.
- [ ] QA de navegador y exportación de escritorio.

La prueba del generador con Node.js no sustituye la prueba del proyecto dentro de GDevelop. No se afirma que la previsualización se haya ejecutado.
