import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ItemPedido, ProductoMenu } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-pedido',
  templateUrl: 'pedido.page.html',
  styleUrls: ['pedido.page.scss'],
  standalone: false,
})
export class PedidoPage implements OnInit, OnDestroy {
  itemsPedido: ItemPedido[] = [];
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

  private suscripcionPedido?: Subscription;

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.suscripcionPedido = this.menuService.pedido$.subscribe((items) => {
      this.itemsPedido = items;
      this.totalUnidades = this.menuService.obtenerTotalUnidades();
      this.totalImporte = this.menuService.obtenerTotalImporte();
    });
  }

  ngOnDestroy(): void {
    this.suscripcionPedido?.unsubscribe();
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
    this.menuService.vaciarPedido();
    this.mensajeToast = `¡Pedido confirmado por $${totalConfirmado}! Podés retirarlo en barra.`;
    this.toastAbierto = true;
  }

  private vaciarPedido(): void {
    this.menuService.vaciarPedido();
    this.mensajeToast = 'Se vació el pedido.';
    this.toastAbierto = true;
  }
}
