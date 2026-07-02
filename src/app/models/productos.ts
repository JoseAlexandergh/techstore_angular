export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  marca: string;
  categoria: string;
  precio: number;
  precioOriginal: number;
  descuento: number;
  envioGratis: boolean;
  stock: number;
  color: string;
  imagen: string;
  destacado: boolean;
  especificaciones: { [clave: string]: string };
}