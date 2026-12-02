import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Sucursal } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-sucursales',
  templateUrl: 'sucursales.page.html',
  styleUrls: ['sucursales.page.scss'],
  standalone: false,
})
export class SucursalesPage implements OnInit, OnDestroy {
  sucursales: Sucursal[] = [];
  sucursalActivaId: number | null = null;
  cargando = false;
  errorCarga: string | null = null;
  toastAbierto = false;
  mensajeToast = '';

  private readonly suscripciones = new Subscription();

  constructor(
    private menuService: MenuService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarSucursales();
    this.suscripciones.add(
      this.menuService.sucursalRetiro$.subscribe((sucursal) => {
        this.sucursalActivaId = sucursal ? sucursal.id : null;
        this.cdr.markForCheck();
      })
    );
  }

  ngOnDestroy(): void {
    this.suscripciones.unsubscribe();
  }

  cargarSucursales(forzarRecarga = false): void {
    this.cargando = true;
    this.errorCarga = null;
    this.cdr.markForCheck();

    this.suscripciones.add(
      this.menuService.obtenerDatosMenu(forzarRecarga).subscribe({
        next: (datos) => {
          this.sucursales = datos.sucursales;
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorCarga =
            'No se pudieron cargar las sucursales. Intentá nuevamente.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      })
    );
  }

  esSucursalSeleccionada(sucursalId: number): boolean {
    return this.sucursalActivaId === sucursalId;
  }

  elegirParaRetiro(sucursal: Sucursal): void {
    this.menuService.seleccionarSucursalRetiro(sucursal);
    this.mensajeToast = `${sucursal.nombre} seleccionada para retirar tu pedido.`;
    this.toastAbierto = true;
  }
}
