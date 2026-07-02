import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/productos';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  template: `
    <div class="tarjeta-producto h-100">

      <span *ngIf="producto.descuento > 0" class="badge-oferta mb-2 align-self-start">
        {{ producto.descuento }}% OFF
      </span>
      <span *ngIf="producto.envioGratis && producto.descuento === 0"
            class="badge-oferta mb-2 align-self-start">
        Envío Gratis
      </span>

      <img [src]="producto.imagen" [alt]="producto.nombre"
           onerror="this.src='assets/img/placeholder.jpg'">

      <strong class="mb-1">{{ producto.nombre }}</strong>

      <span class="text-muted" style="font-size:0.8rem;">
        {{ producto.marca | uppercase }}
      </span>

      <div class="my-2">
        <span style="font-size:1.1rem;font-weight:700;color:var(--color-primario);">
          {{ producto.precio | currency:'USD':'symbol':'1.0-0' }}
        </span>
        <span *ngIf="producto.descuento > 0"
              class="text-decoration-line-through text-muted ms-2"
              style="font-size:0.85rem;">
          {{ producto.precioOriginal | currency:'USD':'symbol':'1.0-0' }}
        </span>
      </div>

      <span [ngClass]="producto.stock > 0 ? 'text-success' : 'text-danger'"
            style="font-size:0.8rem;font-weight:600;">
        {{ producto.stock > 0 ? '✔ Disponible' : '✖ Agotado' }}
      </span>

      <div class="d-flex gap-2 mt-auto pt-3">
        <a [routerLink]="['/producto', producto.id]"
           class="btn btn-outline-primary btn-sm flex-grow-1">
          Ver detalles
        </a>
        <button class="btn btn-sm flex-grow-1 btn-primary-ts"
                [disabled]="producto.stock === 0"
                (click)="onAgregar()">
          Añadir
        </button>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input() producto!: Producto;
  @Output() agregado = new EventEmitter<Producto>();
  onAgregar(): void { this.agregado.emit(this.producto); }
}