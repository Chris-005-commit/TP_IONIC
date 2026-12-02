# Documentación de uso de IA (`IA.md`)

Este archivo documenta el uso de inteligencia artificial durante el desarrollo del proyecto **Café Bruma — Menú & Pedidos**, conforme a los requisitos de evaluación de la materia.

## Herramienta utilizada

- **Google Antigravity** (asistente de programación agéntico en el editor/terminal).

## Flujo de trabajo y prompts principales

1. **Análisis de consigna y elección de arquitectura:**
   - *Prompt:* Análisis del documento del proyecto final para identificar la alternativa más simple, estable y alineada con la rúbrica (opción 9: menú de cafetería con JSON local).
2. **Inicialización del proyecto Ionic + Angular:**
   - *Prompt:* Creación del proyecto base con plantilla `tabs` (`--type=angular`), configuración de `git` y commits progresivos hacia el repositorio remoto.
3. **Modelado de datos, entorno y servicio:**
   - *Prompt:* Definición de interfaces TypeScript, archivo `src/assets/data/menu.json`, variables en `environment.ts` / `environment.prod.ts` y creación de `MenuService` con `HttpClient` y estado del pedido.
4. **Implementación de vistas, componentes Ionic y documentación:**
   - *Prompt:* Construcción de las pestañas `Menú`, `Pedido` y `Sucursales` con estados de carga (`ion-spinner`), manejo de errores, componentes Ionic requeridos, `README.md` y `IA.md`.

## Qué partes del código se generaron con asistencia de IA

- Estructura de interfaces en `src/app/models/menu.model.ts` y datos iniciales de ejemplo en `src/assets/data/menu.json`.
- Implementación de `src/app/services/menu.service.ts` para consumo HTTP del JSON local y gestión reactiva del pedido con `BehaviorSubject`.
- Refactorización de la navegación de 3 pestañas en `src/app/tabs/` y creación de las páginas `menu`, `pedido` y `sucursales` en `src/app/pages/`.
- Hojas de estilo locales, variables de tema en `src/theme/variables.scss` y archivos `README.md` / `IA.md`.

## Qué se revisó, modificó o corrigió después

- **Reglas de ESLint frente a los requisitos de la rúbrica:** Al ejecutar `npm run lint`, la configuración por defecto de Angular 22 marcaba errores por usar inyección por constructor (`@angular-eslint/prefer-inject`) y directivas estructurales `*ngIf` / `*ngFor` (`@angular-eslint/template/prefer-control-flow`). Como la consigna solicita explícitamente servicios inyectados por constructor y el uso de `*ngFor`, se ajustó `eslint.config.js` desactivando esas dos reglas estilísticas para mantener compatibilidad con la rúbrica y pasar el linter sin errores.
- **Pruebas unitarias:** Se actualizaron los archivos `*.spec.ts` de `tabs` y de las tres páginas para proveer `provideHttpClient()` en `TestBed` al inyectar `MenuService`.
- **Verificación de compilación y tests:** Se validó el proyecto ejecutando `npm run build`, `npm run lint` y `npx ng test --watch=false`.
