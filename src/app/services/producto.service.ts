import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Producto } from '../models/productos';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private url         = 'assets/data/productos.json';
  private urlExterna  = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.url).pipe(
      tap(productos => {
        console.log(`[ProductoService] ${productos.length} productos cargados`);
      }),
      map(productos => productos.map(p => ({
        ...p,
        precio:         Number(p.precio),
        precioOriginal: Number(p.precioOriginal),
        stock:          Number(p.stock)
      }))),
      catchError(err => {
        console.error('[ProductoService] Error:', err);
        return of([]);
      })
    );
  }

  obtenerProducto(id: number): Observable<Producto | undefined> {
    return this.obtenerProductos().pipe(
      map(productos => productos.find(p => p.id === id))
    );
  }

  obtenerDestacados(): Observable<Producto[]> {
    return this.obtenerProductos().pipe(
      map(productos => productos.filter(p => p.destacado && p.stock > 0))
    );
  }

  buscarProductos(termino: string): Observable<Producto[]> {
    return this.obtenerProductos().pipe(
      map(productos => productos.filter(p =>
        p.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        p.marca.toLowerCase().includes(termino.toLowerCase())
      ))
    );
  }

  // Consumo de API pública externa — Fake Store API
  obtenerProductosExternos(): Observable<Producto[]> {
    return this.http.get<any[]>(this.urlExterna).pipe(
      tap(data => {
        console.log('[FakeStore API] Productos recibidos:', data.length);
      }),
      map(items => items.map(item => ({
        id:             item.id + 1000,
        sku:            'EXT-' + item.id,
        nombre:         item.title,
        marca:          item.category,
        categoria:      item.category,
        precio:         Math.round(item.price),
        precioOriginal: Math.round(item.price),
        descuento:      0,
        envioGratis:    item.price > 50,
        stock:          10,
        color:          'negro',
        imagen:         item.image,
        destacado:      false,
        especificaciones: {
          descripcion: item.description?.slice(0, 60) + '...'
        }
      } as Producto))),
      catchError(err => {
        console.error('[FakeStore API] Error:', err);
        return of([]);
      })
    );
  }

  filtrarProductos(productos: Producto[], filtros: {
    categoria?: string;
    marca?:     string;
    precioMin?: number;
    precioMax?: number;
    color?:     string;
  }): Producto[] {
    return productos.filter(p => {
      const okCat   = !filtros.categoria || p.categoria === filtros.categoria;
      const okMarca = !filtros.marca     || p.marca     === filtros.marca;
      const okMin   = !filtros.precioMin || p.precio    >= filtros.precioMin;
      const okMax   = !filtros.precioMax || p.precio    <= filtros.precioMax;
      const okColor = !filtros.color     || p.color     === filtros.color;
      return okCat && okMarca && okMin && okMax && okColor;
    });
  }
}