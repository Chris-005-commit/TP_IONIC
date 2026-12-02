import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { PedidoPageRoutingModule } from './pedido-routing.module';
import { PedidoPage } from './pedido.page';

@NgModule({
  imports: [IonicModule, CommonModule, FormsModule, PedidoPageRoutingModule],
  declarations: [PedidoPage],
})
export class PedidoPageModule {}
