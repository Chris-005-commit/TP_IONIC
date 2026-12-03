# Café Bruma — Menú & Pedidos

Aplicación móvil híbrida desarrollada con **Ionic + Angular** como proyecto final. Permite explorar la carta de una cafetería de especialidad y pastelería artesanal, buscar y filtrar productos por categoría, armar un pedido eligiendo la sucursal de retiro y consultar la información de cada local.

## Integrantes

- **Christian Gonzalez**

## Fuente de datos

La aplicación consume datos en formato JSON desde un archivo local ubicado en:

- `src/assets/data/menu.json`

La ruta del origen de datos se encuentra centralizada en los archivos de entorno:

- `src/environments/environment.ts` (`menuDataUrl: 'assets/data/menu.json'`)
- `src/environments/environment.prod.ts` (`menuDataUrl: 'assets/data/menu.json'`)

El acceso se realiza mediante `MenuService` (`src/app/services/menu.service.ts`), un servicio con `providedIn: 'root'` que utiliza `HttpClient` inyectado por constructor y administra el estado compartido del pedido y de la sucursal de retiro.

## Estructura del proyecto

```text
src/
├── app/
│   ├── models/        # Interfaces TypeScript (MenuData, ProductoMenu, Sucursal, ItemPedido)
│   ├── pages/
│   │   ├── menu/      # Pestaña Menú: carga en ngOnInit, buscador, categorías y carrito
│   │   ├── pedido/    # Pestaña Pedido: resumen, selector de sucursal y confirmación
│   │   └── sucursales/# Pestaña Sucursales: acordeón de locales y selección de retiro
│   ├── services/      # MenuService + pruebas unitarias (menu.service.spec.ts)
│   └── tabs/          # Navegación de 3 pestañas con íconos y badge en vivo
├── assets/
│   └── data/          # menu.json con productos, categorías y sucursales
└── environments/      # environment.ts y environment.prod.ts con menuDataUrl
```

## Funcionalidades y componentes de Ionic utilizados

- **Pestaña Menú (`/tabs/menu`):**
  - Carga la carta en `ngOnInit` mostrando un indicador `ion-spinner` y manejo de errores con botón de reintento.
  - Buscador en tiempo real (`ion-searchbar`) combinado con filtro por categorías (`Todos`, `Cafés`, `Pastelería`, `Salados`) mediante `ion-segment`.
  - Tarjetas de producto (`ion-card`) con etiquetas (`ion-chip`, `ion-badge`) y controles `+` / `−` (`ion-button`).
- **Pestaña Pedido (`/tabs/pedido`):**
  - Lista de productos agregados (`ion-list`, `ion-item`) con cálculo de subtotales y total general.
  - Selector de sucursal de retiro (`ion-select`) sincronizado con `MenuService`.
  - Badge en vivo en la barra de pestañas con la cantidad total de unidades.
  - Confirmación y vaciado del pedido mediante `ion-alert` y notificación con `ion-toast`.
- **Pestaña Sucursales (`/tabs/sucursales`):**
  - Carga las sucursales en `ngOnInit` con estados de carga y error.
  - Detalle desplegable por local mediante `ion-accordion-group` e `ion-accordion`, mostrando dirección, horarios, teléfono y servicios (`ion-chip`).
  - Permite seleccionar la sucursal activa para retirar el pedido con notificación `ion-toast`.

## Cómo ejecutar el proyecto

### Requisitos previos

- Node.js (v20 o superior recomendado)
- npm
- Ionic CLI (`npm install -g @ionic/cli`)

### Instalación, ejecución y verificación

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo en el navegador
ionic serve
# o también:
npm start

# 3. Compilar para producción
npm run build

# 4. Ejecutar linter y pruebas unitarias (6 archivos / 10 tests)
npm run lint
npx ng test --watch=false
```

## Capturas de pantalla

> Para completar esta sección antes de la entrega final, ejecutá `ionic serve`, abrí la vista móvil en el navegador (`F12`) y guardá las capturas en `docs/screenshots/` como `menu.png`, `pedido.png` y `sucursales.png`.

| Menú | Pedido | Sucursales |
| :---: | :---: | :---: |
| ![Menú](docs/screenshots/menu.png) | ![Pedido](docs/screenshots/pedido.png) | ![Sucursales](docs/screenshots/sucursales.png) |
