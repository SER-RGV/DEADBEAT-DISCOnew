# Estado de implementación — GDevelop

## Decisiones aprobadas
- [x] Combate action directo, sin dados como mecánica principal.
- [x] Protagonista en solitario, sin compañeros de IA.
- [x] Mazmorras híbridas: salas autorales y generación procedural.

## Implementado en esta entrega
- [x] Proyecto GDevelop basado en el formato de proyecto 5.6.
- [x] Siete escenas: Boot, MainMenu, Intro, Refuge, Dungeon, Combat y Results.
- [x] Once recursos originales importados y declarados en el proyecto.
- [x] Movimiento top-down nativo y animaciones idle/caminar.
- [x] Enemigos con persecución básica y daño por contacto.
- [x] Ataque manual con ratón/espacio, hitbox temporal y enfriamiento.
- [x] HUD de vida y bajas, colisiones con muros y escena de resultados.
- [x] Generador híbrido determinista independiente en JavaScript ES Module.
- [x] Tests Node.js de reproducibilidad, variación por semilla, conectividad, puertas recíprocas, inicio/jefe y dimensiones.
- [x] Prueba de estrés adicional: 500 mapas generados con semillas/dimensiones variadas pasaron la validación del grafo.

## Validación efectuada
- [x] JSON del proyecto parseado y revisado.
- [x] Siete escenas y referencias de instancias/objetos inspeccionadas.
- [x] Las once rutas de recursos están declaradas bajo `gdevelop/assets/`.
- [x] Lógica del generador ejecutada con Node.js 22: pruebas indicadas arriba superadas.
- [ ] Abrir y previsualizar `game.json` dentro del editor GDevelop.
- [ ] Ajustar colisiones, pivotes, tamaño visual y cámara tras prueba real.

## Pendiente de integración y producción
- [ ] Conectar el grafo generado a la escena Dungeon y permitir navegación entre habitaciones.
- [ ] Construir las habitaciones híbridas con prefabs originales, puertas, props y encuentros.
- [ ] Reconstruir Refugio completo, estaciones y NPC.
- [ ] Migrar arsenal, arquetipos de enemigos, jefes y habilidades.
- [ ] Migrar inventario, economía, progresión, desbloqueos y guardado.
- [ ] Migrar audio y cinemáticas.
- [ ] Importar el resto del catálogo de assets/animaciones.
- [ ] QA de navegador, rendimiento y exportación de escritorio.

La prueba del generador se ejecutó en Node.js; no sustituye la validación del proyecto dentro de GDevelop. No se afirma que la previsualización se haya ejecutado.
