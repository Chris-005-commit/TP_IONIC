import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CategoriaMenu, NegocioInfo, ProductoMenu } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-menu',
  templateUrl: 'menu.page.html',
  styleUrls: ['menu.page.scss'],
  standalone: false,
})
export class MenuPage implements OnInit, OnDestroy {
  negocio?: NegocioInfo;
  categorias: CategoriaMenu[] = [];
  productos: ProductoMenu[] = [];
  productosFiltrados: ProductoMenu[] = [];
  categoriaSeleccionada = 'todos';
  terminoBusqueda = '';

  cargando = false;
  errorCarga: string | null = null;

  private readonly iconosPorCategoria: Record<string, string> = {
    cafes: 'cafe-outline',
    pasteleria: 'sparkles-outline',
    salados: 'restaurant-outline',
  };

  private suscripcionPedido?: Subscription;

  constructor(
    private menuService: MenuService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarMenu();
    this.suscripcionPedido = this.menuService.pedido$.subscribe(() => {
      this.cdr.markForCheck();
    });
  }

  ngOnDestroy(): void {
    this.suscripcionPedido?.unsubscribe();
  }

  cargarMenu(forzarRecarga = false): void {
    this.cargando = true;
    this.errorCarga = null;
    this.cdr.markForCheck();

    this.menuService.obtenerDatosMenu(forzarRecarga).subscribe({
      next: (datos) => {
        this.negocio = datos.negocio;
        this.categorias = datos.categorias;
        this.productos = datos.productos;
        this.filtrarProductos();
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorCarga =
          'No se pudo cargar la carta. Verificá los datos e intentá nuevamente.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  onCategoriaChange(event: CustomEvent): void {
    const valor = event.detail.value;
    if (typeof valor === 'string') {
      this.categoriaSeleccionada = valor;
      this.filtrarProductos();
    }
  }

  onBuscar(event: CustomEvent): void {
    const valor = event.detail.value;
    this.terminoBusqueda = typeof valor === 'string' ? valor : '';
    this.filtrarProductos();
  }

  limpiarBusqueda(): void {
    this.terminoBusqueda = '';
    this.filtrarProductos();
  }

  limpiarFiltros(): void {
    this.categoriaSeleccionada = 'todos';
    this.terminoBusqueda = '';
    this.filtrarProductos();
  }

  filtrarProductos(): void {
    const texto = this.terminoBusqueda.trim().toLowerCase();

    this.productosFiltrados = this.productos.filter((producto) => {
      const coincideCategoria =
        this.categoriaSeleccionada === 'todos' ||
        producto.categoria === this.categoriaSeleccionada;

      const coincideTexto =
        !texto ||
        producto.nombre.toLowerCase().includes(texto) ||
        producto.descripcion.toLowerCase().includes(texto);

      return coincideCategoria && coincideTexto;
    });
  }

  obtenerIconoCategoria(categoria: string): string {
    return this.iconosPorCategoria[categoria] || 'pricetag-outline';
  }

  agregar(producto: ProductoMenu): void {
    this.menuService.agregarProducto(producto);
  }

  quitar(productoId: number): void {
    this.menuService.quitarProducto(productoId);
  }

  obtenerCantidad(productoId: number): number {
    return this.menuService.obtenerCantidad(productoId);
  }
}
