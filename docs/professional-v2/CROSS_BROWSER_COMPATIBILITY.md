# Compatibilidad cross-browser — Fase 5.3

Fecha de ejecución: 7 de diciembre de 2026. Build estático servido con Astro Preview en `http://127.0.0.1:4397`; ningún servidor de desarrollo se usó como representación de producción. Playwright local `1.65.2`. Binarios instalados por Playwright: Chromium revision `1255`, Firefox `1572`, WebKit `2388`.

## Matriz funcional

| Motor Playwright | Suite funcional | Resultado    |
| ---------------- | --------------: | ------------ |
| Chromium         | 46 casos únicos | 46 aprobados |
| Firefox          | 46 casos únicos | 46 aprobados |
| WebKit           | 46 casos únicos | 46 aprobados |

Los 46 casos incluyen 44 pruebas funcionales previas y dos casos de seguridad de Fase 5.3. La prueba de idioma/rutas, navegación, filtros, galerías, presupuesto, privacidad, recursos, responsive y 404 se ejecutó en cada motor. Son 46 casos lógicos × 3 motores (138 ejecuciones), no 138 pruebas funcionales distintas. La matriz de axe de 214 casos se ejecutó en Chromium, no se multiplicó por motor.

## Cobertura visual y límites

Los tests inspeccionan layout sin overflow en viewports 390, 768 y 1920 px, ampliación de texto al 200 %, preferencias de movimiento, carga de recursos, foco y recorrido móvil. Se usaron perfiles Desktop Chrome, Desktop Firefox y Desktop Safari de Playwright. No se realizó comparación pixel-perfect entre motores ni prueba en hardware táctil real, Safari/iOS, lector de pantalla o versiones móviles del sistema operativo.

Una primera ejecución WebKit reportó siete imágenes de carga diferida como fallidas antes de que el motor las solicitase. La evidencia mostró que la prueba inspeccionaba imágenes fuera de viewport sin esperar su carga. Se cambió el contexto de prueba para solicitar eager las imágenes únicamente durante esa comprobación; los recursos respondieron y cargaron. No fue un fallo de los archivos servidos.

Firefox se quedó bloqueado en ejecución dentro del sandbox local incluso en un caso de navegación. La repetición autorizada fuera del sandbox completó el caso y la suite de 46; por tanto se clasifica como limitación del entorno de aislamiento y no como fallo del producto.

Los resultados son pruebas de los motores Playwright asociados a las revisiones citadas. WebKit de escritorio no constituye certificación de Safari real ni de iOS.
