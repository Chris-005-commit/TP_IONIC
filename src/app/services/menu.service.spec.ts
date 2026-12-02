import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { MenuData, ProductoMenu } from '../models/menu.model';
import { MenuService } from './menu.service';

describe('MenuService', () => {
  let service: MenuService;
  let httpMock: HttpTestingController;

  const productoMock: ProductoMenu = {
    id: 1,
    nombre: 'Flat White',
    descripcion: 'Espresso doble con leche vaporizada',
    precio: 3600,
    categoria: 'cafes',
  };

  const segundoProductoMock: ProductoMenu = {
    id: 2,
    nombre: 'Medialuna',
    descripcion: 'Medialuna artesanal de manteca',
    precio: 1500,
    categoria: 'pasteleria',
  };

  const menuDataMock: MenuData = {
    negocio: {
      nombre: 'Café Bruma',
      eslogan: 'Café de especialidad',
    },
    categorias: [
      { id: 'todos', nombre: 'Todos' },
      { id: 'cafes', nombre: 'Cafés' },
    ],
    productos: [productoMock, segundoProductoMock],
    sucursales: [
      {
        id: 1,
        nombre: 'Sucursal Centro',
        barrio: 'Microcentro',
        direccion: 'Av. Corrientes 1450',
        horario: '07:30 a 20:30',
        telefono: '+54 11 4321-8800',
        servicios: ['Wi-Fi'],
      },
      {
        id: 2,
        nombre: 'Sucursal Palermo',
        barrio: 'Palermo',
        direccion: 'Gorriti 4820',
        horario: '08:30 a 21:30',
        telefono: '+54 11 4832-5510',
        servicios: ['Patio'],
      },
    ],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(MenuService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load menu data from environment URL and set default pickup branch', () => {
    let recibido: MenuData | undefined;

    service.obtenerDatosMenu().subscribe((datos) => {
      recibido = datos;
    });

    const req = httpMock.expectOne(environment.menuDataUrl);
    expect(req.request.method).toBe('GET');
    req.flush(menuDataMock);

    expect(recibido?.productos.length).toBe(2);

    let sucursalId: number | undefined;
    service.sucursalRetiro$.subscribe((s) => {
      sucursalId = s?.id;
    });
    expect(sucursalId).toBe(1);
  });

  it('should use cached menu data unless force reload is requested', () => {
    service.obtenerDatosMenu().subscribe();
    httpMock.expectOne(environment.menuDataUrl).flush(menuDataMock);

    // Segunda llamada sin forzar recarga usa caché
    service.obtenerDatosMenu().subscribe();
    httpMock.expectNone(environment.menuDataUrl);

    // Con forzarRecarga = true vuelve a pedir el JSON
    service.obtenerDatosMenu(true).subscribe();
    const reqRecarga = httpMock.expectOne(environment.menuDataUrl);
    reqRecarga.flush(menuDataMock);
  });

  it('should add, decrement, calculate totals, and clear order', () => {
    service.agregarProducto(productoMock);
    service.agregarProducto(productoMock);
    service.agregarProducto(segundoProductoMock);

    expect(service.obtenerCantidad(1)).toBe(2);
    expect(service.obtenerCantidad(2)).toBe(1);
    expect(service.obtenerTotalUnidades()).toBe(3);
    expect(service.obtenerTotalImporte()).toBe(8700);

    service.quitarProducto(1);
    expect(service.obtenerCantidad(1)).toBe(1);
    expect(service.obtenerTotalUnidades()).toBe(2);

    service.quitarProducto(1);
    expect(service.obtenerCantidad(1)).toBe(0);

    service.vaciarPedido();
    expect(service.obtenerTotalUnidades()).toBe(0);
    expect(service.obtenerTotalImporte()).toBe(0);
  });

  it('should switch pickup branch by id', () => {
    service.obtenerDatosMenu().subscribe();
    httpMock.expectOne(environment.menuDataUrl).flush(menuDataMock);

    service.seleccionarSucursalRetiroPorId(2);

    let nombreSucursal: string | undefined;
    service.sucursalRetiro$.subscribe((s) => {
      nombreSucursal = s?.nombre;
    });
    expect(nombreSucursal).toBe('Sucursal Palermo');
  });
});
