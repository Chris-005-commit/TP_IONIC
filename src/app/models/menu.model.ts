export interface NegocioInfo {
  nombre: string;
  eslogan: string;
}

export interface CategoriaMenu {
  id: string;
  nombre: string;
}

export interface ProductoMenu {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  etiqueta?: string;
  destacado?: boolean;
}

export interface Sucursal {
  id: number;
  nombre: string;
  barrio: string;
  direccion: string;
  horario: string;
  telefono: string;
  servicios: string[];
}

export interface MenuData {
  negocio: NegocioInfo;
  categorias: CategoriaMenu[];
  productos: ProductoMenu[];
  sucursales: Sucursal[];
}

export interface ItemPedido {
  producto: ProductoMenu;
  cantidad: number;
}
