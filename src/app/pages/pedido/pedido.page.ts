import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ItemPedido, ProductoMenu, Sucursal } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-pedido',
  templateUrl: 'pedido.page.html',
  styleUrls: ['pedido.page.scss'],
  standalone: false,
})
export class PedidoPage implements OnInit, OnDestroy {
  itemsPedido: ItemPedido[] = [];
  sucursales: Sucursal[] = [];
  sucursalSeleccionada: Sucursal | null = null;
  totalUnidades = 0;
  totalImporte = 0;

  alertaConfirmarAbierta = false;
  alertaVaciarAbierta = false;
  toastAbierto = false;
  mensajeToast = '';

  readonly botonesConfirmar = [
    {
      text: 'Cancelar',
      role: 'cancel',
    },
    {
      text: 'Confirmar',
      role: 'confirm',
      handler: () => {
        this.confirmarPedido();
      },
    },
  ];

  readonly botonesVaciar = [
    {
      text: 'Cancelar',
      role: 'cancel',
    },
    {
      text: 'Vaciar',
      role: 'destructive',
      handler: () => {
        this.vaciarPedido();
      },
    },
  ];

  private readonly suscripciones = new Subscription();

  constructor(
    private menuService: MenuService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.suscripciones.add(
      this.menuService.obtenerDatosMenu().subscribe({
        next: (datos) => {
          this.sucursales = datos.sucursales;
          this.cdr.markForCheck();
        },
        error: () => {
          this.sucursales = [];
          this.cdr.markForCheck();
        },
      })
    );

    this.suscripciones.add(
      this.menuService.pedido$.subscribe((items) => {
        this.itemsPedido = items;
        this.totalUnidades = this.menuService.obtenerTotalUnidades();
        this.totalImporte = this.menuService.obtenerTotalImporte();
        this.cdr.markForCheck();
      })
    );

    this.suscripciones.add(
      this.menuService.sucursalRetiro$.subscribe((sucursal) => {
        this.sucursalSeleccionada = sucursal;
        this.cdr.markForCheck();
      })
    );
  }

  ngOnDestroy(): void {
    this.suscripciones.unsubscribe();
  }

  get mensajeConfirmacion(): string {
    const destino = this.sucursalSeleccionada
      ? ` para retirar en ${this.sucursalSeleccionada.nombre} (${this.sucursalSeleccionada.direccion})`
      : '';
    return `¿Deseás confirmar tu pedido por $${this.totalImporte}${destino}?`;
  }

  onSucursalChange(event: CustomEvent): void {
    const sucursalId = Number(event.detail.value);
    if (!Number.isNaN(sucursalId)) {
      this.menuService.seleccionarSucursalRetiroPorId(sucursalId);
    }
  }

  agregar(producto: ProductoMenu): void {
    this.menuService.agregarProducto(producto);
  }

  quitar(productoId: number): void {
    this.menuService.quitarProducto(productoId);
  }

  abrirAlertaConfirmar(): void {
    this.alertaConfirmarAbierta = true;
  }

  abrirAlertaVaciar(): void {
    this.alertaVaciarAbierta = true;
  }

  private confirmarPedido(): void {
    const totalConfirmado = this.totalImporte;
    const sucursalTexto = this.sucursalSeleccionada
      ? ` Retirá en ${this.sucursalSeleccionada.nombre}.`
      : ' Podés retirarlo en barra.';
    this.menuService.vaciarPedido();
    this.mensajeToast = `¡Pedido confirmado por $${totalConfirmado}!${sucursalTexto}`;
    this.toastAbierto = true;
    this.cdr.markForCheck();
  }

  private vaciarPedido(): void {
    this.menuService.vaciarPedido();
    this.mensajeToast = 'Se vació el pedido.';
    this.toastAbierto = true;
    this.cdr.markForCheck();
  }
}
