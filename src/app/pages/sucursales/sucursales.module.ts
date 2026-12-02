import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';
import { SucursalesPageRoutingModule } from './sucursales-routing.module';
import { SucursalesPage } from './sucursales.page';

@NgModule({
  imports: [IonicModule, CommonModule, FormsModule, SucursalesPageRoutingModule],
  declarations: [SucursalesPage],
})
export class SucursalesPageModule {}
