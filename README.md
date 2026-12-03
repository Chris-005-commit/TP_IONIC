# Café Bruma — Menú & Pedidos

Aplicación móvil híbrida desarrollada con **Ionic + Angular** como proyecto final. Permite explorar la carta de una cafetería de especialidad y pastelería artesanal, filtrar productos por categoría, armar y confirmar un pedido, y consultar las sucursales disponibles.

## Integrantes

- **Christian Gonzalez**

## Fuente de datos

La aplicación consume datos en formato JSON desde un archivo local ubicado en:

- `src/assets/data/menu.json`

La ruta del origen de datos se encuentra centralizada en los archivos de entorno:

- `src/environments/environment.ts` (`menuDataUrl: 'assets/data/menu.json'`)
- `src/environments/environment.prod.ts` (`menuDataUrl: 'assets/data/menu.json'`)

El acceso se realiza mediante `MenuService` (`src/app/services/menu.service.ts`), un servicio con `providedIn: 'root'` que utiliza `HttpClient` inyectado por constructor.

## Estructura y funcionalidades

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

- Node.js (versión compatible con la versión de Angular del proyecto)
- npm
- Ionic CLI (`npm install -g @ionic/cli`)

### Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo en el navegador
ionic serve

# 3. Compilar para producción
npm run build

```

La aplicación se abre en `http://localhost:8100`. La compilación de producción genera los archivos en la carpeta `www/`.

## Capturas de pantalla

Las siguientes imágenes muestran las tres pestañas y las principales funcionalidades de la aplicación.

### Menú general

![Menú general](docs/screenshots/01-menu-general.webp)

### Filtro de cafés

![Filtro de cafés](docs/screenshots/02-filtro-cafes.webp)

### Filtro de pastelería

![Filtro de pastelería](docs/screenshots/03-filtro-pasteleria.webp)

### Filtro de salados

![Filtro de salados](docs/screenshots/04-filtro-salados.webp)

### Búsqueda de productos

![Búsqueda de productos](docs/screenshots/05-buscador.webp)

### Pedido con productos y total

![Pedido con productos y total](docs/screenshots/06-pedido.webp)

### Sucursales y punto de retiro

![Sucursales y punto de retiro](docs/screenshots/07-sucursales.webp)

### Confirmación del pedido y estado vacío

![Confirmación del pedido y estado vacío](docs/screenshots/08-pedido-confirmado.webp)
