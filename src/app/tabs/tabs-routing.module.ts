import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'menu',
        loadChildren: () =>
          import('../pages/menu/menu.module').then((m) => m.MenuPageModule),
      },
      {
        path: 'pedido',
        loadChildren: () =>
          import('../pages/pedido/pedido.module').then(
            (m) => m.PedidoPageModule
          ),
      },
      {
        path: 'sucursales',
        loadChildren: () =>
          import('../pages/sucursales/sucursales.module').then(
            (m) => m.SucursalesPageModule
          ),
      },
      {
        path: '',
        redirectTo: '/tabs/menu',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/menu',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
