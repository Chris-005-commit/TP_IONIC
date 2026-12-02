import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { MenuService } from '../services/menu.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage implements OnInit, OnDestroy {
  totalUnidades = 0;
  private suscripcion?: Subscription;

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.suscripcion = this.menuService.pedido$.subscribe(() => {
      this.totalUnidades = this.menuService.obtenerTotalUnidades();
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }
}
