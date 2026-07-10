import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, RouterLink],
  template: `
    <div class="container py-4">

      <!-- Navegación rápida -->
      <div class="d-flex gap-2 mb-4 flex-wrap">
        <a routerLink="/" class="btn btn-outline-secondary btn-sm">🏠 Inicio</a>
        <a routerLink="/productos" class="btn btn-outline-primary btn-sm">🛍️ Catálogo</a>
        <a routerLink="/carrito" class="btn btn-sm btn-primary-ts">🛒 Mi Carrito</a>
        <a routerLink="/contacto" class="btn btn-outline-secondary btn-sm">📬 Contacto</a>
      </div>

      <div class="row g-4">

        <!-- Formulario izquierda -->
        <div class="col-lg-7">
          <h2 class="fw-bold mb-4" style="color:var(--color-primario);">
            🔒 Checkout
          </h2>

          <form [formGroup]="form" (ngSubmit)="onSubmit()">

            <h6 class="fw-bold mb-3" style="color:var(--color-primario);">
              Datos personales
            </h6>

            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label fw-bold">Nombre completo *</label>
                <input class="form-control" formControlName="nombre"
                       placeholder="Juan Pérez">
                <div *ngIf="f['nombre'].touched && f['nombre'].errors?.['required']"
                     class="text-danger small mt-1">Obligatorio.</div>
                <div *ngIf="f['nombre'].touched && f['nombre'].errors?.['minlength']"
                     class="text-danger small mt-1">Mínimo 3 caracteres.</div>
              </div>

              <div class="col-md-6">
                <label class="form-label fw-bold">Email *</label>
                <input class="form-control" formControlName="email"
                       placeholder="juan@email.com">
                <div *ngIf="f['email'].touched && f['email'].errors?.['required']"
                     class="text-danger small mt-1">Obligatorio.</div>
                <div *ngIf="f['email'].touched && f['email'].errors?.['email']"
                     class="text-danger small mt-1">Email inválido.</div>
              </div>

              <div class="col-md-6">
                <label class="form-label fw-bold">Teléfono *</label>
                <input class="form-control" formControlName="telefono"
                       placeholder="8095555555">
                <div *ngIf="f['telefono'].touched && f['telefono'].errors?.['required']"
                     class="text-danger small mt-1">Obligatorio.</div>
              </div>

              <div class="col-md-6">
                <label class="form-label fw-bold">Dirección *</label>
                <input class="form-control" formControlName="direccion"
                       placeholder="Calle, Número, Ciudad">
                <div *ngIf="f['direccion'].touched && f['direccion'].errors?.['required']"
                     class="text-danger small mt-1">Obligatorio.</div>
              </div>

              <div class="col-12">
                <label class="form-label fw-bold">Número de tarjeta *</label>
                <input class="form-control" formControlName="tarjeta"
                       placeholder="1234567890123456" maxlength="16">
                <div *ngIf="f['tarjeta'].touched && f['tarjeta'].errors?.['required']"
                     class="text-danger small mt-1">Obligatorio.</div>
                <div *ngIf="f['tarjeta'].touched && f['tarjeta'].errors?.['minlength']"
                     class="text-danger small mt-1">Debe tener 16 dígitos.</div>
              </div>
            </div>

            <button type="submit"
                    class="btn btn-primary-ts w-100 py-3 mt-4 fs-5"
                    [disabled]="procesando">
              <span *ngIf="!procesando">💳 Confirmar compra</span>
              <span *ngIf="procesando">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Procesando...
              </span>
            </button>

          </form>
        </div>

        <!-- Resumen derecha -->
        <div class="col-lg-5">
          <div class="card border-0 shadow-sm p-4 sticky-top" style="top:20px;">
            <h6 class="fw-bold mb-3" style="color:var(--color-primario);">
              📋 Resumen del pedido
            </h6>
            <div class="d-flex justify-content-between mb-2">
              <span class="text-muted">Subtotal</span>
              <span>{{ carritoService.subtotal | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2 text-muted small">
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
          </div>
        </div>

      </div>
    </div>

    <!-- Factura modal -->
    <div *ngIf="ordenConfirmada"
         class="position-fixed top-0 start-0 w-100 h-100 d-flex
                align-items-center justify-content-center"
         style="background:rgba(0,0,0,0.6);z-index:9999;
                overflow-y:auto;padding:20px;">

      <div class="bg-white rounded-4 shadow-lg w-100"
           style="max-width:480px;">

        <!-- Cabecera -->
        <div style="background:linear-gradient(135deg,var(--color-primario),
                    var(--color-secundario));padding:24px;
                    border-radius:16px 16px 0 0;
                    text-align:center;color:white;">
          <div style="font-size:3rem;">✅</div>
          <h3 class="fw-bold mt-1 mb-0">¡Compra exitosa!</h3>
          <p class="opacity-75 mb-0 small">
            Gracias por tu compra en TechStore
          </p>
        </div>

        <!-- Cuerpo -->
        <div class="p-4">

          <!-- Número de orden -->
          <div class="text-center mb-3 p-3 rounded"
               style="background:#F0FDF4;border:1px solid #BBF7D0;">
            <p class="text-muted small mb-1">Número de orden</p>
            <h4 class="fw-bold mb-0" style="color:var(--color-primario);">
              {{ numeroOrden }}
            </h4>
            <p class="text-muted small mb-0">{{ fechaOrden }}</p>
          </div>

          <!-- Datos cliente -->
          <h6 class="fw-bold border-bottom pb-1 mb-2"
              style="color:var(--color-primario);">
            Datos del cliente
          </h6>
          <div class="d-flex justify-content-between small mb-1">
            <span class="text-muted">Nombre:</span>
            <span class="fw-bold">{{ form.get('nombre')?.value }}</span>
          </div>
          <div class="d-flex justify-content-between small mb-1">
            <span class="text-muted">Email:</span>
            <span class="fw-bold">{{ form.get('email')?.value }}</span>
          </div>
          <div class="d-flex justify-content-between small mb-1">
            <span class="text-muted">Teléfono:</span>
            <span class="fw-bold">{{ form.get('telefono')?.value }}</span>
          </div>
          <div class="d-flex justify-content-between small mb-1">
            <span class="text-muted">Dirección:</span>
            <span class="fw-bold">{{ form.get('direccion')?.value }}</span>
          </div>
          <div class="d-flex justify-content-between small mb-3">
            <span class="text-muted">Tarjeta:</span>
            <span class="fw-bold">
              **** **** ****
              {{ form.get('tarjeta')?.value?.slice(-4) }}
            </span>
          </div>

          <!-- Resumen pago -->
          <h6 class="fw-bold border-bottom pb-1 mb-2"
              style="color:var(--color-primario);">
            Resumen de pago
          </h6>
          <div class="d-flex justify-content-between small mb-1">
            <span class="text-muted">Subtotal:</span>
            <span>
              {{ subtotalGuardado | currency:'USD':'symbol':'1.2-2' }}
            </span>
          </div>
          <div class="d-flex justify-content-between small mb-2">
            <span class="text-muted">ITBIS (18%):</span>
            <span>
              {{ impuestosGuardados | currency:'USD':'symbol':'1.2-2' }}
            </span>
          </div>
          <div class="d-flex justify-content-between fw-bold
                      pt-2 border-top">
            <span>Total pagado:</span>
            <span style="color:var(--color-primario);font-size:1.1rem;">
              {{ totalPagado | currency:'USD':'symbol':'1.2-2' }}
            </span>
          </div>

          <!-- Nota email -->
          <div class="p-2 rounded small text-center mt-3"
               style="background:#FEF9C3;color:#92400E;
                      border:1px solid #FDE68A;">
            📧 Resumen enviado a
            <strong>{{ form.get('email')?.value }}</strong>
          </div>

          <button class="btn btn-primary-ts w-100 mt-3 py-2 fw-bold"
                  (click)="cerrarDialog()">
            Aceptar y volver al inicio
          </button>

        </div>
      </div>
    </div>
  `
})
export class CheckoutComponent implements OnInit {
  form!:             FormGroup;
  procesando         = false;
  ordenConfirmada    = false;
  numeroOrden        = '';
  totalPagado        = 0;
  subtotalGuardado   = 0;
  impuestosGuardados = 0;
  fechaOrden         = '';

  constructor(
    private fb:             FormBuilder,
    public  carritoService: CarritoService,
    private authService:    AuthService,
    private router:         Router
  ) {}

  ngOnInit(): void {
    const usuario = this.authService.usuarioActual;
    this.form = this.fb.group({
      nombre:    [usuario?.nombre ?? '',
                  [Validators.required, Validators.minLength(3)]],
      email:     [usuario?.email  ?? '',
                  [Validators.required, Validators.email]],
      telefono:  ['', Validators.required],
      direccion: ['', Validators.required],
      tarjeta:   ['', [Validators.required, Validators.minLength(16)]]
    });
  }

  get f() { return this.form.controls; }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    // Guardar totales ANTES de vaciar carrito
    const subtotal   = this.carritoService.subtotal;
    const impuestos  = this.carritoService.impuestos;
    const total      = this.carritoService.total;

    this.procesando         = true;
    this.subtotalGuardado   = subtotal;
    this.impuestosGuardados = impuestos;
    this.totalPagado        = total;

    setTimeout(() => {
      try {
        this.numeroOrden = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
        this.fechaOrden  = new Date().toLocaleDateString('es-DO');

        localStorage.setItem('techstore_ultima_orden', JSON.stringify({
          numero:    this.numeroOrden,
          total:     total,
          subtotal:  subtotal,
          impuestos: impuestos,
          fecha:     this.fechaOrden,
          cliente:   this.form.value
        }));

        this.procesando      = false;
        this.ordenConfirmada = true;

      } catch (e) {
        console.error('[Checkout] Error:', e);
        this.procesando = false;
        alert('Ocurrió un error. Intenta de nuevo.');
      }
    }, 1500);
  }

  cerrarDialog(): void {
    this.carritoService.vaciar();
    this.ordenConfirmada = false;
    this.router.navigate(['/']);
  }
}