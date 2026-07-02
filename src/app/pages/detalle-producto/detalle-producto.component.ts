import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { Producto } from '../../models/productos';
import { DescuentoPipe } from '../../pipes/descuento-pipe';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DescuentoPipe],
  template: `
    <div class="container py-5">
      <a routerLink="/productos"
         class="text-decoration-none mb-4 d-inline-block"
         style="color:var(--color-secundario);">
        ← Volver al catálogo
      </a>

      <div *ngIf="cargando" class="text-center py-5">
        <div class="spinner-border" style="color:var(--color-secundario);"></div>
      </div>

      <div *ngIf="!cargando && !producto" class="text-center py-5">
        <h3 class="text-danger">Producto no encontrado</h3>
        <a routerLink="/productos" class="btn btn-primary-ts mt-3">Ver catálogo</a>
      </div>

      <div *ngIf="producto" class="row g-5">

        <!-- Imagen -->
        <div class="col-md-5 text-center">
          <img [src]="producto.imagen" [alt]="producto.nombre"
               class="img-fluid rounded border p-3"
               style="max-height:350px;object-fit:contain;"
               onerror="this.src='assets/img/placeholder.jpg'">
        </div>

        <!-- Info -->
        <div class="col-md-7">
          <span class="badge mb-2"
                style="background:var(--color-secundario);">
            {{ producto.categoria | uppercase }}
          </span>
          <h1 class="fw-bold" style="color:var(--color-primario);">
            {{ producto.nombre }}
          </h1>
          <p class="text-muted small">SKU: {{ producto.sku }}</p>

          <div class="my-3">
  <span style="font-size:2rem;font-weight:700;color:var(--color-primario);">
    {{ producto.precio | currency:'USD':'symbol':'1.0-0' }}
  </span>

  <span *ngIf="producto.descuento > 0"
        class="text-decoration-line-through text-muted ms-3">
    {{ producto.precioOriginal | currency:'USD':'symbol':'1.0-0' }}
  </span>

  <span *ngIf="producto.descuento > 0" class="badge-oferta ms-2">
    {{ producto.descuento }}% OFF
  </span>

  <p *ngIf="producto.descuento > 0" class="text-muted small">
    Precio con descuento:
    <strong style="color:#065F46;">
      {{ producto.precio | descuento:producto.descuento | currency:'USD':'symbol':'1.0-0' }}
    </strong>
  </p>
</div>

          <p [ngClass]="producto.stock > 0 ? 'text-success' : 'text-danger'"
             class="fw-bold">
            {{ producto.stock > 0
               ? '✔ En stock (' + producto.stock + ' unidades)'
               : '✖ Agotado' }}
          </p>

          <p *ngIf="producto.envioGratis" class="text-success small">
            🚚 Envío gratis
          </p>

          <button class="btn btn-primary-ts w-100 py-3 mt-2"
                  [disabled]="producto.stock === 0"
                  (click)="agregar()">
            <span *ngIf="!agregado">🛒 Añadir al carrito</span>
            <span *ngIf="agregado">✔ ¡Añadido!</span>
          </button>

          <!-- Especificaciones -->
          <div class="mt-4">
            <h5 class="fw-bold border-bottom pb-2"
                style="color:var(--color-primario);">
              Especificaciones
            </h5>
            <table class="table table-sm table-striped">
              <tbody>
                <tr *ngFor="let spec of especificaciones">
                  <td class="text-muted fw-bold text-capitalize"
                      style="width:40%;">{{ spec.clave }}</td>
                  <td>{{ spec.valor }}</td>
                </tr>
                <tr>
                  <td class="text-muted fw-bold">Marca</td>
                  <td>{{ producto.marca }}</td>
                </tr>
                <tr>
                  <td class="text-muted fw-bold">Color</td>
                  <td>{{ producto.color }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DetalleProductoComponent implements OnInit {
  producto?: Producto;
  especificaciones: { clave: string; valor: string }[] = [];
  cargando = true;
  agregado = false;

  constructor(
    private route:           ActivatedRoute,
    private productoService: ProductoService,
    private carritoService:  CarritoService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productoService.obtenerProducto(id).subscribe(p => {
      this.producto = p;
      if (p) {
        this.especificaciones = Object.entries(p.especificaciones)
          .map(([clave, valor]) => ({ clave, valor: String(valor) }));
      }
      this.cargando = false;
    });
  }

  agregar(): void {
    if (!this.producto) return;
    this.carritoService.agregar(this.producto);
    this.agregado = true;
    setTimeout(() => this.agregado = false, 2000);
  }
}