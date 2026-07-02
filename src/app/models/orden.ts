import { Producto } from './productos';
import { Cliente } from './cliente';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

export interface Orden {
  numero: string;
  items: ItemCarrito[];
  subtotal: number;
  impuestos: number;
  total: number;
  fecha: string;
  cliente: Cliente;
}