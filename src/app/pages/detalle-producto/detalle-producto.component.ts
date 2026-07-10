import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { Producto } from '../../models/productos';
import { DescuentoPipe } from '../../pipes/descuento-pipe';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, UpperCasePipe, DescuentoPipe],
  template: `
    <!-- Navegación rápida -->
    <div class="container pt-4">
      <div class="d-flex gap-2 mb-3 flex-wrap">
        <a routerLink="/"          class="btn btn-outline-secondary btn-sm">🏠 Inicio</a>
        <a routerLink="/productos" class="btn btn-outline-primary btn-sm">← Volver al catálogo</a>
        <a routerLink="/carrito"   class="btn btn-sm btn-primary-ts">🛒 Mi Carrito</a>
        <a routerLink="/contacto"  class="btn btn-outline-secondary btn-sm">📬 Contacto</a>
      </div>
    </div>

    <!-- Cargando -->
    <div *ngIf="cargando" class="text-center py-5">
      <div class="spinner-border" style="color:var(--color-secundario);
           width:3rem;height:3rem;"></div>
      <p class="text-muted mt-3">Cargando producto...</p>
    </div>

    <!-- No encontrado -->
    <div *ngIf="!cargando && !producto" class="text-center py-5">
      <div style="font-size:4rem;">😕</div>
      <h3 class="text-danger mt-3">Producto no encontrado</h3>
      <a routerLink="/productos" class="btn btn-primary-ts mt-3 px-4">
        Ver catálogo
      </a>
    </div>

    <!-- Detalle del producto -->
    <div *ngIf="!cargando && producto" class="container pb-5">

      <!-- Breadcrumb -->
      <nav class="mb-4">
        <small class="text-muted">
          <a routerLink="/" class="text-decoration-none"
             style="color:var(--color-secundario);">Inicio</a>
          <span class="mx-2">›</span>
          <a routerLink="/productos" class="text-decoration-none"
             style="color:var(--color-secundario);">Catálogo</a>
          <span class="mx-2">›</span>
          <span style="color:var(--color-texto);">{{ producto.nombre }}</span>
        </small>
      </nav>

      <div class="row g-5 align-items-start">

        <!-- Imagen izquierda -->
        <div class="col-lg-5">
          <div class="position-relative">

            <!-- Badge oferta -->
            <div *ngIf="producto.descuento > 0"
                 class="position-absolute top-0 start-0 m-3"
                 style="z-index:2;">
              <span style="background:var(--color-acento);color:white;
                           font-weight:700;font-size:0.9rem;padding:6px 14px;
                           border-radius:20px;">
                {{ producto.descuento }}% OFF
              </span>
            </div>

            <div *ngIf="producto.envioGratis && producto.descuento === 0"
                 class="position-absolute top-0 start-0 m-3"
                 style="z-index:2;">
              <span style="background:#065F46;color:white;font-weight:700;
                           font-size:0.85rem;padding:6px 14px;border-radius:20px;">
                🚚 Envío Gratis
              </span>
            </div>

            <!-- Imagen principal -->
            <div class="rounded-4 overflow-hidden d-flex align-items-center
                        justify-content-center"
                 style="background:white;border:1px solid #E2E8F0;
                        min-height:380px;padding:30px;
                        box-shadow:0 8px 32px rgba(0,0,0,0.08);">
              <img [src]="producto.imagen"
                   [alt]="producto.nombre"
                   class="img-fluid"
                   style="max-height:320px;object-fit:contain;
                          transition:transform 0.4s ease;"
                   (mouseover)="$any($event.target).style.transform='scale(1.05)'"
                   (mouseout)="$any($event.target).style.transform='scale(1)'"
                   onerror="this.src='assets/img/placeholder.jpg'">
            </div>

            <!-- SKU -->
            <p class="text-muted small text-center mt-2 mb-0">
              SKU: {{ producto.sku }}
            </p>
          </div>
        </div>

        <!-- Info derecha -->
        <div class="col-lg-7">

          <!-- Categoría y marca -->
          <div class="d-flex gap-2 mb-3 flex-wrap">
            <span class="badge rounded-pill px-3 py-2"
                  style="background:var(--color-secundario);color:white;
                         font-size:0.75rem;letter-spacing:0.5px;">
              {{ producto.categoria | uppercase }}
            </span>
            <span class="badge rounded-pill px-3 py-2"
                  style="background:#F1F5F9;color:var(--color-primario);
                         font-size:0.75rem;">
              {{ producto.marca | uppercase }}
            </span>
            <span *ngIf="producto.destacado"
                  class="badge rounded-pill px-3 py-2"
                  style="background:#FEF3C7;color:#92400E;font-size:0.75rem;">
              ⭐ Destacado
            </span>
          </div>

          <!-- Nombre -->
          <h1 class="fw-bold mb-2" style="color:var(--color-primario);
              font-size:1.9rem;line-height:1.2;">
            {{ producto.nombre }}
          </h1>

          <!-- Precio -->
          <div class="d-flex align-items-baseline gap-3 my-3">
            <span style="font-size:2.4rem;font-weight:800;
                         color:var(--color-primario);">
              {{ producto.precio | currency:'USD':'symbol':'1.0-0' }}
            </span>
            <span *ngIf="producto.descuento > 0"
                  class="text-decoration-line-through text-muted fs-5">
              {{ producto.precioOriginal | currency:'USD':'symbol':'1.0-0' }}
            </span>
            <span *ngIf="producto.descuento > 0"
                  style="background:#FEE2E2;color:#991B1B;padding:4px 10px;
                         border-radius:20px;font-size:0.85rem;font-weight:700;">
              Ahorras
              {{ producto.precioOriginal - producto.precio
                 | currency:'USD':'symbol':'1.0-0' }}
            </span>
          </div>

          <!-- Precio con pipe personalizado -->
          <p *ngIf="producto.descuento > 0" class="text-muted small mb-3">
            Precio con {{ producto.descuento }}% de descuento aplicado:
            <strong style="color:#065F46;">
              {{ producto.precio | descuento:0 | currency:'USD':'symbol':'1.2-2' }}
            </strong>
          </p>

          <!-- Disponibilidad -->
          <div class="d-flex align-items-center gap-3 mb-4">
            <span *ngIf="producto.stock > 0"
                  class="d-flex align-items-center gap-2 fw-bold"
                  style="color:#065F46;">
              <span style="width:10px;height:10px;border-radius:50%;
                           background:#065F46;display:inline-block;"></span>
              En stock — {{ producto.stock }} unidades disponibles
            </span>
            <span *ngIf="producto.stock === 0"
                  class="d-flex align-items-center gap-2 fw-bold text-danger">
              <span style="width:10px;height:10px;border-radius:50%;
                           background:#EF4444;display:inline-block;"></span>
              Agotado
            </span>
            <span *ngIf="producto.envioGratis"
                  style="color:#065F46;font-size:0.85rem;">
              🚚 Envío gratis incluido
            </span>
          </div>

          <!-- Selector de cantidad -->
          <div *ngIf="producto.stock > 0" class="d-flex align-items-center
               gap-3 mb-4">
            <span class="fw-bold text-muted small">Cantidad:</span>
            <div class="d-flex align-items-center gap-2">
              <button class="btn btn-outline-secondary btn-sm px-3"
                      (click)="cantidad > 1 ? cantidad = cantidad - 1 : null">
                −
              </button>
              <span class="fw-bold fs-5" style="min-width:32px;text-align:center;">
                {{ cantidad }}
              </span>
              <button class="btn btn-outline-secondary btn-sm px-3"
                      (click)="cantidad < producto.stock
                               ? cantidad = cantidad + 1 : null">
                +
              </button>
            </div>
          </div>

          <!-- Botones acción -->
          <div class="d-flex gap-3 mb-4 flex-wrap">
            <button class="btn btn-primary-ts px-5 py-3 fw-bold fs-6 flex-grow-1"
                    [disabled]="producto.stock === 0"
                    (click)="agregar()"
                    style="border-radius:12px;transition:all 0.2s;">
              <span *ngIf="!agregado">🛒 Añadir al carrito</span>
              <span *ngIf="agregado">✔ ¡Añadido al carrito!</span>
            </button>

            <a routerLink="/carrito"
               class="btn btn-outline-primary px-4 py-3 fw-bold flex-grow-1"
               style="border-radius:12px;">
              Ver carrito
            </a>
          </div>

          <!-- Garantías -->
          <div class="row g-2 mb-4">
            <div class="col-6">
              <div class="d-flex align-items-center gap-2 p-3 rounded-3"
                   style="background:#F8FAFC;border:1px solid #E2E8F0;">
                <span style="font-size:1.4rem;">🛡️</span>
                <div>
                  <p class="fw-bold mb-0 small">Garantía oficial</p>
                  <p class="text-muted mb-0" style="font-size:0.75rem;">
                    1 año de garantía
                  </p>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex align-items-center gap-2 p-3 rounded-3"
                   style="background:#F8FAFC;border:1px solid #E2E8F0;">
                <span style="font-size:1.4rem;">↩️</span>
                <div>
                  <p class="fw-bold mb-0 small">Devoluciones</p>
                  <p class="text-muted mb-0" style="font-size:0.75rem;">
                    30 días sin costo
                  </p>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex align-items-center gap-2 p-3 rounded-3"
                   style="background:#F8FAFC;border:1px solid #E2E8F0;">
                <span style="font-size:1.4rem;">🔒</span>
                <div>
                  <p class="fw-bold mb-0 small">Pago seguro</p>
                  <p class="text-muted mb-0" style="font-size:0.75rem;">
                    Encriptación SSL
                  </p>
                </div>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex align-items-center gap-2 p-3 rounded-3"
                   style="background:#F8FAFC;border:1px solid #E2E8F0;">
                <span style="font-size:1.4rem;">📦</span>
                <div>
                  <p class="fw-bold mb-0 small">Empaque seguro</p>
                  <p class="text-muted mb-0" style="font-size:0.75rem;">
                    Protección total
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Especificaciones técnicas -->
      <div class="mt-5">
        <div class="row">
          <div class="col-12">
            <h3 class="fw-bold mb-4 pb-2 border-bottom"
                style="color:var(--color-primario);">
              📋 Especificaciones Técnicas
            </h3>
          </div>
        </div>

        <div class="row g-3">
          <div class="col-md-6">
            <table class="table table-striped rounded-3 overflow-hidden">
              <tbody>
                <tr *ngFor="let spec of especificaciones">
                  <td class="fw-bold text-capitalize py-3"
                      style="color:var(--color-primario);
                             background:#F8FAFC;width:45%;">
                    {{ spec.clave }}
                  </td>
                  <td class="py-3">{{ spec.valor }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="col-md-6">
            <table class="table table-striped rounded-3 overflow-hidden">
              <tbody>
                <tr>
                  <td class="fw-bold py-3"
                      style="color:var(--color-primario);
                             background:#F8FAFC;width:45%;">
                    Marca
                  </td>
                  <td class="py-3">{{ producto.marca | uppercase }}</td>
                </tr>
                <tr>
                  <td class="fw-bold py-3"
                      style="color:var(--color-primario);background:#F8FAFC;">
                    Categoría
                  </td>
                  <td class="py-3">{{ producto.categoria }}</td>
                </tr>
                <tr>
                  <td class="fw-bold py-3"
                      style="color:var(--color-primario);background:#F8FAFC;">
                    Color
                  </td>
                  <td class="py-3 text-capitalize">{{ producto.color }}</td>
                </tr>
                <tr>
                  <td class="fw-bold py-3"
                      style="color:var(--color-primario);background:#F8FAFC;">
                    Stock
                  </td>
                  <td class="py-3">{{ producto.stock }} unidades</td>
                </tr>
                <tr>
                  <td class="fw-bold py-3"
                      style="color:var(--color-primario);background:#F8FAFC;">
                    Envío
                  </td>
                  <td class="py-3">
                    <span *ngIf="producto.envioGratis"
                          style="color:#065F46;font-weight:700;">
                      🚚 Gratis
                    </span>
                    <span *ngIf="!producto.envioGratis" class="text-muted">
                      Costo estándar
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="fw-bold py-3"
                      style="color:var(--color-primario);background:#F8FAFC;">
                    SKU
                  </td>
                  <td class="py-3 text-muted small">{{ producto.sku }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- CTA final -->
      <div class="mt-5 p-5 rounded-4 text-center text-white"
           style="background:linear-gradient(135deg,var(--color-primario),
                  var(--color-secundario));">
        <h4 class="fw-bold mb-2">¿Listo para llevar el {{ producto.nombre }}?</h4>
        <p class="opacity-75 mb-4">
          {{ producto.stock > 0
             ? 'Quedan solo ' + producto.stock + ' unidades disponibles.'
             : 'Este producto está agotado actualmente.' }}
        </p>
        <button *ngIf="producto.stock > 0"
                class="btn btn-warning btn-lg fw-bold px-5 py-3"
                style="border-radius:12px;"
                (click)="agregar()">
          {{ agregado ? '✔ ¡Añadido!' : '🛒 Añadir al carrito — '
             + (producto.precio | currency:'USD':'symbol':'1.0-0') }}
        </button>
        <p *ngIf="producto.stock === 0"
           class="btn btn-secondary btn-lg fw-bold px-5 py-3 mb-0"
           style="border-radius:12px;cursor:not-allowed;">
          Producto agotado
        </p>
      </div>

    </div>

    <!-- Toast -->
    <div *ngIf="toastVisible"
         class="position-fixed bottom-0 end-0 m-4 p-3 rounded-3
                text-white fw-bold"
         style="background:#065F46;z-index:9999;min-width:240px;
                box-shadow:0 8px 24px rgba(0,0,0,0.2);">
      🛒 {{ toastMsg }}
    </div>
  `
})
export class DetalleProductoComponent implements OnInit {
  producto?:        Producto;
  especificaciones: { clave: string; valor: string }[] = [];
  cargando          = true;
  agregado          = false;
  cantidad          = 1;
  toastVisible      = false;
  toastMsg          = '';

  constructor(
    private route:           ActivatedRoute,
    private productoService: ProductoService,
    private carritoService:  CarritoService
  ) {}

  ngOnInit(): void {
  const idParam = this.route.snapshot.paramMap.get('id');
  const id      = idParam ? parseInt(idParam, 10) : 0;

  if (!id || isNaN(id)) {
    this.cargando = false;
    return;
  }

  this.productoService.obtenerProductos().subscribe(productos => {
    this.producto = productos.find(p => Number(p.id) === id);
    if (this.producto) {
      this.especificaciones = Object.entries(
        this.producto.especificaciones || {}
      ).map(([clave, valor]) => ({ clave, valor: String(valor) }));
    }
    this.cargando = false;
  });
}

  agregar(): void {
    if (!this.producto) return;
    this.carritoService.agregar(this.producto, this.cantidad);
    this.agregado = true;
    this.toastMsg = '"' + this.producto.nombre + '" añadido al carrito';
    this.toastVisible = true;
    setTimeout(() => {
      this.agregado     = false;
      this.toastVisible = false;
    }, 2500);
  }
}