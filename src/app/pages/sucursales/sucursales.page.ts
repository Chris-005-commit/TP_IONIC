import { Component, OnInit } from '@angular/core';
import { Sucursal } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-sucursales',
  templateUrl: 'sucursales.page.html',
  styleUrls: ['sucursales.page.scss'],
  standalone: false,
})
export class SucursalesPage implements OnInit {
  sucursales: Sucursal[] = [];
  cargando = false;
  errorCarga: string | null = null;

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.cargarSucursales();
  }

  cargarSucursales(forzarRecarga = false): void {
    this.cargando = true;
    this.errorCarga = null;

    this.menuService.obtenerDatosMenu(forzarRecarga).subscribe({
      next: (datos) => {
        this.sucursales = datos.sucursales;
        this.cargando = false;
      },
      error: () => {
        this.errorCarga =
          'No se pudieron cargar las sucursales. Intentá nuevamente.';
        this.cargando = false;
      },
    });
  }
}
