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
    <div class="container py-5" style="max-width:640px;">
      <h2 class="fw-bold mb-4" style="color:var(--color-primario);">🔒 Checkout</h2>

      <!-- Resumen del carrito -->
      <div class="card border-0 shadow-sm p-3 mb-4">
        <h6 class="fw-bold mb-3" style="color:var(--color-primario);">Resumen del pedido</h6>
        <div class="d-flex justify-content-between mb-1">
          <span class="text-muted">Subtotal</span>
          <span>{{ carritoService.subtotal | currency:'USD':'symbol':'1.2-2' }}</span>
        </div>
        <div class="d-flex justify-content-between mb-1 text-muted">
          <span>ITBIS (18%)</span>
          <span>{{ carritoService.impuestos | currency:'USD':'symbol':'1.2-2' }}</span>
        </div>
        <hr class="my-2">
        <div class="d-flex justify-content-between fw-bold fs-5">
          <span>Total</span>
          <span style="color:var(--color-primario);">
            {{ carritoService.total | currency:'USD':'symbol':'1.2-2' }}
          </span>
        </div>
      </div>

      <!-- Formulario reactivo -->
      <form [formGroup]="form" (ngSubmit)="onSubmit()">

        <h6 class="fw-bold mb-3 mt-4" style="color:var(--color-primario);">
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
                   placeholder="809-555-5555">
            <div *ngIf="f['telefono'].touched && f['telefono'].errors?.['pattern']"
                 class="text-danger small mt-1">Formato: 809-555-5555</div>
          </div>

          <div class="col-md-6">
            <label class="form-label fw-bold">Dirección *</label>
            <input class="form-control" formControlName="direccion"
                   placeholder="Calle, Número, Ciudad">
            <div *ngIf="f['direccion'].touched && f['direccion'].errors?.['required']"
                 class="text-danger small mt-1">Obligatorio.</div>
          </div>
        </div>

        <h6 class="fw-bold mb-3 mt-4" style="color:var(--color-primario);">
          Datos de pago
        </h6>

        <div class="row g-3">
          <div class="col-12">
            <label class="form-label fw-bold">Número de tarjeta *</label>
            <input class="form-control" formControlName="tarjeta"
                   placeholder="1234567890123456" maxlength="16">
            <div *ngIf="f['tarjeta'].touched && f['tarjeta'].errors?.['required']"
                 class="text-danger small mt-1">Obligatorio.</div>
            <div *ngIf="f['tarjeta'].touched && f['tarjeta'].errors?.['pattern']"
                 class="text-danger small mt-1">Debe tener 16 dígitos numéricos.</div>
          </div>
        </div>

        <button type="submit"
                class="btn btn-primary-ts w-100 py-3 mt-4 fs-5"
                [disabled]="form.invalid || procesando">
          <span *ngIf="!procesando">Confirmar compra</span>
          <span *ngIf="procesando">
            <span class="spinner-border spinner-border-sm me-2"></span>
            Procesando...
          </span>
        </button>

      </form>

      <!-- Dialog confirmación -->
      <div *ngIf="ordenConfirmada"
           class="position-fixed top-0 start-0 w-100 h-100 d-flex
                  align-items-center justify-content-center"
           style="background:rgba(0,0,0,0.6);z-index:9999;">
        <div class="bg-white rounded-4 p-5 text-center shadow-lg"
             style="max-width:420px;width:90%;">
          <div style="font-size:4rem;">✅</div>
          <h3 class="fw-bold mt-2" style="color:var(--color-primario);">
            ¡Compra exitosa!
          </h3>
          <p class="text-muted">Número de orden:</p>
          <h4 class="fw-bold" style="color:var(--color-secundario);">
            {{ numeroOrden }}
          </h4>
          <p class="text-muted mt-2">
            Total pagado:
            <strong>{{ totalPagado | currency:'USD':'symbol':'1.2-2' }}</strong>
          </p>
          <p class="text-muted small">{{ fechaOrden }}</p>
          <button class="btn btn-primary-ts mt-3 px-5" (click)="cerrarDialog()">
            Aceptar
          </button>
        </div>
      </div>
    </div>
  `
})
export class CheckoutComponent implements OnInit {
  form!:           FormGroup;
  procesando       = false;
  ordenConfirmada  = false;
  numeroOrden      = '';
  totalPagado      = 0;
  fechaOrden       = '';

  constructor(
    private fb:              FormBuilder,
    public  carritoService:  CarritoService,
    private authService:     AuthService,
    private router:          Router
  ) {}

  ngOnInit(): void {
    const usuario = this.authService.usuarioActual;

    this.form = this.fb.group({
      nombre:    [usuario?.nombre ?? '', [Validators.required, Validators.minLength(3)]],
      email:     [usuario?.email  ?? '', [Validators.required, Validators.email]],
      telefono:  ['', [Validators.required,
                       Validators.pattern(/^\d{3}-\d{3}-\d{4}$/)]],
      direccion: ['', Validators.required],
      tarjeta:   ['', [Validators.required,
                       Validators.pattern(/^\d{16}$/)]]
    });
  }

  get f() { return this.form.controls; }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.procesando  = true;
    this.totalPagado = this.carritoService.total;

    setTimeout(() => {
      this.numeroOrden = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
      this.fechaOrden  = new Date().toLocaleDateString('es-DO');

      localStorage.setItem('techstore_ultima_orden', JSON.stringify({
        numero:   this.numeroOrden,
        total:    this.totalPagado,
        fecha:    this.fechaOrden,
        cliente:  this.form.value
      }));

      this.procesando     = false;
      this.ordenConfirmada = true;
    }, 1500);
  }

  cerrarDialog(): void {
    this.carritoService.vaciar();
    this.ordenConfirmada = false;
    this.router.navigate(['/']);
  }
}