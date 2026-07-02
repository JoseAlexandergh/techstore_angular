import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../models/productos';
import { ItemCarrito } from '../models/orden';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private CLAVE = 'techstore_carrito';
  private itemsSubject = new BehaviorSubject<ItemCarrito[]>(this.cargarStorage());

  items$ = this.itemsSubject.asObservable();

  private cargarStorage(): ItemCarrito[] {
    try {
      const data = localStorage.getItem(this.CLAVE);
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  }

  private guardarStorage(items: ItemCarrito[]): void {
    localStorage.setItem(this.CLAVE, JSON.stringify(items));
  }

  private emitir(items: ItemCarrito[]): void {
    this.itemsSubject.next(items);
    this.guardarStorage(items);
  }

  agregar(producto: Producto, cantidad = 1): void {
    const items = [...this.itemsSubject.value];
    const idx   = items.findIndex(i => i.producto.id === producto.id);
    if (idx >= 0) {
      items[idx] = { ...items[idx], cantidad: items[idx].cantidad + cantidad };
    } else {
      items.push({ producto, cantidad });
    }
    this.emitir(items);
  }

  eliminar(id: number): void {
    this.emitir(this.itemsSubject.value.filter(i => i.producto.id !== id));
  }

  actualizarCantidad(id: number, cantidad: number): void {
    if (cantidad <= 0) { this.eliminar(id); return; }
    const items = this.itemsSubject.value.map(i =>
      i.producto.id === id ? { ...i, cantidad } : i
    );
    this.emitir(items);
  }

  vaciar(): void { this.emitir([]); }

  get subtotal(): number {
    return this.itemsSubject.value
      .reduce((s, i) => s + i.producto.precio * i.cantidad, 0);
  }

  get impuestos(): number { return this.subtotal * 0.18; }
  get total(): number     { return this.subtotal + this.impuestos; }

  get conteo(): number {
    return this.itemsSubject.value.reduce((s, i) => s + i.cantidad, 0);
  }

  // Requerido explícitamente por la práctica
  calcularTotal(): number {
    return this.total;
  }
}