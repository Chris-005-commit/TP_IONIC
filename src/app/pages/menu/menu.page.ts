import { Component, OnDestroy, OnInit } from '@angular/core';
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

  cargando = false;
  errorCarga: string | null = null;

  private suscripcionPedido?: Subscription;

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.cargarMenu();
    this.suscripcionPedido = this.menuService.pedido$.subscribe();
  }

  ngOnDestroy(): void {
    this.suscripcionPedido?.unsubscribe();
  }

  cargarMenu(forzarRecarga = false): void {
    this.cargando = true;
    this.errorCarga = null;

    this.menuService.obtenerDatosMenu(forzarRecarga).subscribe({
      next: (datos) => {
        this.negocio = datos.negocio;
        this.categorias = datos.categorias;
        this.productos = datos.productos;
        this.filtrarProductos();
        this.cargando = false;
      },
      error: () => {
        this.errorCarga =
          'No se pudo cargar la carta. Verificá los datos e intentá nuevamente.';
        this.cargando = false;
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

  filtrarProductos(): void {
    if (this.categoriaSeleccionada === 'todos') {
      this.productosFiltrados = [...this.productos];
      return;
    }
    this.productosFiltrados = this.productos.filter(
      (producto) => producto.categoria === this.categoriaSeleccionada
    );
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
