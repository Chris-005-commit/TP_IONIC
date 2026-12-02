import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ItemPedido,
  MenuData,
  ProductoMenu,
  Sucursal,
} from '../models/menu.model';

/**
 * Servicio central encargado de obtener el menú y sucursales desde el JSON local
 * configurado en environments, y de administrar el estado del pedido y retiro.
 */
@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private readonly menuUrl = environment.menuDataUrl;
  private cacheMenu: MenuData | null = null;
  private readonly pedidoSubject = new BehaviorSubject<ItemPedido[]>([]);
  private readonly sucursalRetiroSubject = new BehaviorSubject<Sucursal | null>(
    null
  );

  readonly pedido$: Observable<ItemPedido[]> = this.pedidoSubject.asObservable();
  readonly sucursalRetiro$: Observable<Sucursal | null> =
    this.sucursalRetiroSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Obtiene los datos del menú desde el archivo JSON local.
   * Si se pasa forzarRecarga en true, ignora la caché en memoria.
   */
  obtenerDatosMenu(forzarRecarga = false): Observable<MenuData> {
    if (this.cacheMenu && !forzarRecarga) {
      return of(this.cacheMenu);
    }

    return this.http.get<MenuData>(this.menuUrl).pipe(
      tap((datos) => {
        this.cacheMenu = datos;
        if (!this.sucursalRetiroSubject.value && datos.sucursales.length > 0) {
          this.sucursalRetiroSubject.next(datos.sucursales[0]);
        }
      })
    );
  }

  seleccionarSucursalRetiro(sucursal: Sucursal): void {
    this.sucursalRetiroSubject.next(sucursal);
  }

  seleccionarSucursalRetiroPorId(sucursalId: number): void {
    const encontrada = this.cacheMenu?.sucursales.find(
      (sucursal) => sucursal.id === sucursalId
    );
    if (encontrada) {
      this.sucursalRetiroSubject.next(encontrada);
    }
  }

  agregarProducto(producto: ProductoMenu): void {
    const itemsActuales = [...this.pedidoSubject.value];
    const indice = itemsActuales.findIndex(
      (item) => item.producto.id === producto.id
    );

    if (indice >= 0) {
      itemsActuales[indice] = {
        ...itemsActuales[indice],
        cantidad: itemsActuales[indice].cantidad + 1,
      };
    } else {
      itemsActuales.push({ producto, cantidad: 1 });
    }

    this.pedidoSubject.next(itemsActuales);
  }

  quitarProducto(productoId: number): void {
    const itemsActuales = [...this.pedidoSubject.value];
    const indice = itemsActuales.findIndex(
      (item) => item.producto.id === productoId
    );

    if (indice < 0) {
      return;
    }

    if (itemsActuales[indice].cantidad > 1) {
      itemsActuales[indice] = {
        ...itemsActuales[indice],
        cantidad: itemsActuales[indice].cantidad - 1,
      };
    } else {
      itemsActuales.splice(indice, 1);
    }

    this.pedidoSubject.next(itemsActuales);
  }

  vaciarPedido(): void {
    this.pedidoSubject.next([]);
  }

  obtenerCantidad(productoId: number): number {
    const encontrado = this.pedidoSubject.value.find(
      (item) => item.producto.id === productoId
    );
    return encontrado ? encontrado.cantidad : 0;
  }

  obtenerTotalUnidades(): number {
    return this.pedidoSubject.value.reduce(
      (acum, item) => acum + item.cantidad,
      0
    );
  }

  obtenerTotalImporte(): number {
    return this.pedidoSubject.value.reduce(
      (acum, item) => acum + item.producto.precio * item.cantidad,
      0
    );
  }
}
