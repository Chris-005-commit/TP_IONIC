# Documentación de uso de IA (`IA.md`)

Este archivo documenta el uso de inteligencia artificial durante el desarrollo del proyecto **Café Bruma — Menú & Pedidos**, conforme a los requisitos de evaluación de la materia.

## Herramientas utilizadas

- **Google Antigravity:** asistencia técnica durante el desarrollo, consultas, propuestas de implementación y resolución de errores.
- **ChatGPT (OpenAI):** revisión final de los requisitos del docente y apoyo en la organización y actualización de la documentación.

## Alcance de la participación de IA

Según mi estimación como estudiante, aproximadamente el 50 % del desarrollo fue realizado manualmente por mí y el 50 % contó con asistencia de inteligencia artificial. Esta proporción es orientativa y no corresponde a una medición automática de líneas de código.

La asistencia incluyó consultas, sugerencias y generación de fragmentos de código. El hecho de haber consultado sobre un archivo o una funcionalidad no significa que todo su contenido haya sido generado por IA.

## Flujo de trabajo y prompts principales (resumidos)

1. **Análisis de consigna y elección de arquitectura:**
   - *Prompt:* Análisis del documento del proyecto final para identificar la alternativa más simple, estable y alineada con la rúbrica (opción 9: menú de cafetería con JSON local).
2. **Inicialización del proyecto Ionic + Angular:**
   - *Prompt:* Creación del proyecto base con plantilla `tabs` (`--type=angular`), configuración de `git` y commits progresivos hacia el repositorio remoto.
3. **Modelado de datos, entorno y servicio:**
   - *Prompt:* Definición de interfaces TypeScript, archivo `src/assets/data/menu.json`, variables en `environment.ts` / `environment.prod.ts` y creación de `MenuService` con `HttpClient` y estado del pedido.
4. **Implementación de vistas, componentes Ionic y documentación:**
   - *Prompt:* Construcción de las pestañas `Menú`, `Pedido` y `Sucursales` con estados de carga (`ion-spinner`), manejo de errores, componentes Ionic requeridos, `README.md` y `IA.md`.

## Partes del código en las que se utilizó asistencia de IA

- Propuestas y fragmentos relacionados con la estructura de interfaces en `src/app/models/menu.model.ts` y datos iniciales de ejemplo en `src/assets/data/menu.json`.
- Apoyo en la implementación de `src/app/services/menu.service.ts` para consumo HTTP del JSON local y gestión reactiva del pedido con `BehaviorSubject`.
- Sugerencias y fragmentos para la refactorización de la navegación de 3 pestañas en `src/app/tabs/` y creación de las páginas `menu`, `pedido` y `sucursales` en `src/app/pages/`.
- Apoyo en hojas de estilo locales, variables de tema en `src/theme/variables.scss` y archivos `README.md` / `IA.md`.

Los elementos anteriores identifican las áreas en las que intervino la IA, sin atribuirle la autoría completa de cada archivo. No se dispone de un desglose exacto por línea de código que permita determinar qué fragmentos fueron escritos manualmente y cuáles fueron generados.

## Qué se revisó, modificó o corrigió después

- **Reglas de ESLint frente a los requisitos de la rúbrica:** Al ejecutar `npm run lint`, la configuración por defecto de Angular 22 marcaba errores por usar inyección por constructor (`@angular-eslint/prefer-inject`) y directivas estructurales `*ngIf` / `*ngFor` (`@angular-eslint/template/prefer-control-flow`). Como la rúbrica evalúa la inyección por constructor y menciona `*ngFor` como mecanismo de integración de datos, se ajustó `eslint.config.js` desactivando esas dos reglas estilísticas para mantener el estilo de implementación alineado con la rúbrica.
- **Pruebas unitarias:** Se actualizaron los archivos `*.spec.ts` de `tabs` y de las tres páginas para proveer `provideHttpClient()` en `TestBed` al inyectar `MenuService`.
- **Verificación:** Se comprobó la compilación exitosa mediante `npm run build`. En la documentación inicial también se registraron ejecuciones de `npm run lint` y `npx ng test --watch=false`, cuyos resultados quedan pendientes de corroboración en la revisión final.
- **Documentación:** Se revisó el cumplimiento de la consigna y se actualizaron el README, las referencias a las capturas de pantalla y la declaración de uso de IA con apoyo de ChatGPT.
