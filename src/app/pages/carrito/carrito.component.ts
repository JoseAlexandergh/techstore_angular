import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';
import { ItemCarrito } from '../../models/orden';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  template: `
    <div class="container py-5">
      <h2 class="fw-bold mb-4" style="color:var(--color-primario);">🛍️ Mi Carrito</h2>

      <!-- Vacío -->
      <div *ngIf="(items$ | async)?.length === 0" class="text-center py-5">
        <div style="font-size:4rem;">🛒</div>
        <h4 class="text-muted mt-3">Tu carrito está vacío</h4>
        <a routerLink="/productos" class="btn btn-primary-ts mt-3">Ver Catálogo</a>
      </div>

      <!-- Con productos -->
      <div *ngIf="(items$ | async)?.length! > 0" class="row g-4">

        <!-- Tabla -->
        <div class="col-lg-8">
          <div class="table-responsive">
            <table class="table align-middle">
              <thead style="background:var(--color-primario);color:white;">
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let item of items$ | async">
                  <td>
                    <div class="d-flex align-items-center gap-3">
                      <img [src]="item.producto.imagen" [alt]="item.producto.nombre"
                           width="55" height="45" style="object-fit:contain;border-radius:6px;"
                           onerror="this.src='assets/img/placeholder.jpg'">
                      <span class="fw-600">{{ item.producto.nombre }}</span>
                    </div>
                  </td>
                  <td>{{ item.producto.precio | currency:'USD':'symbol':'1.0-0' }}</td>
                  <td>
                    <div class="d-flex align-items-center gap-2">
                      <button class="btn btn-sm btn-primary-ts px-2"
                              (click)="cambiarCantidad(item, -1)">−</button>
                      <span class="fw-bold">{{ item.cantidad }}</span>
                      <button class="btn btn-sm btn-primary-ts px-2"
                              (click)="cambiarCantidad(item, 1)">+</button>
                    </div>
                  </td>
                  <td class="fw-bold">
                    {{ item.producto.precio * item.cantidad | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <td>
                    <button class="btn btn-sm btn-danger"
                            (click)="eliminar(item.producto.id)">🗑</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <button class="btn btn-outline-danger btn-sm" (click)="vaciar()">
            Vaciar carrito
          </button>
        </div>

        <!-- Resumen -->
        <div class="col-lg-4">
          <div class="card border-0 shadow-sm p-4">
            <h5 class="fw-bold mb-3" style="color:var(--color-primario);">Resumen</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>{{ carritoService.subtotal | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2 text-muted">
              <span>ITBIS (18%)</span>
              <span>{{ carritoService.impuestos | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span style="color:var(--color-primario);">
                {{ carritoService.total | currency:'USD':'symbol':'1.2-2' }}
              </span>
            </div>

            <!-- Progreso -->
            <div class="mt-3">
              <small class="text-muted">Progreso del pedido</small>
              <div class="progress mt-1">
                <div class="progress-bar" role="progressbar"
                     [style.width]="progreso + '%'"
                     style="background:var(--color-secundario);">
                </div>
              </div>
            </div>

            <a routerLink="/checkout"
               class="btn btn-primary-ts w-100 mt-4 py-2">
              🔒 Proceder al pago
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CarritoComponent implements OnInit {
  items$!: Observable<ItemCarrito[]>;
  progreso = 0;

  constructor(public carritoService: CarritoService) {}

  ngOnInit(): void {
    this.items$ = this.carritoService.items$;
    this.carritoService.items$.subscribe(items => {
      const total = items.reduce((s, i) => s + i.cantidad, 0);
      this.progreso = total === 0 ? 0 : total <= 2 ? 33 : total <= 5 ? 66 : 100;
    });
  }

  cambiarCantidad(item: ItemCarrito, delta: number): void {
    this.carritoService.actualizarCantidad(item.producto.id, item.cantidad + delta);
  }

  eliminar(id: number): void { this.carritoService.eliminar(id); }
  vaciar(): void { this.carritoService.vaciar(); }
}