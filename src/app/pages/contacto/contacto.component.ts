import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <!-- Navegación rápida -->
    <div class="container pt-4">
      <div class="d-flex gap-2 mb-4 flex-wrap">
        <a routerLink="/" class="btn btn-outline-secondary btn-sm">🏠 Inicio</a>
        <a routerLink="/productos" class="btn btn-outline-primary btn-sm">🛍️ Catálogo</a>
        <a routerLink="/carrito" class="btn btn-sm btn-primary-ts">🛒 Mi Carrito</a>
        <a routerLink="/checkout" class="btn btn-outline-warning btn-sm">💳 Checkout</a>
      </div>
    </div>

    <div class="container py-3" style="max-width:700px;">
      <h2 class="fw-bold mb-2" style="color:var(--color-primario);">📬 Contacto</h2>
      <p class="text-muted mb-4">Completa el formulario y te responderemos pronto.</p>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="row g-3">

          <div class="col-md-6">
            <label class="form-label fw-bold">Nombre *</label>
            <input class="form-control" formControlName="nombre"
                   placeholder="Juan Pérez">
            <div *ngIf="f['nombre'].touched && f['nombre'].errors?.['required']"
                 class="text-danger small mt-1">Obligatorio.</div>
            <div *ngIf="f['nombre'].touched && f['nombre'].errors?.['minlength']"
                 class="text-danger small mt-1">Mínimo 2 caracteres.</div>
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
            <label class="form-label fw-bold">Teléfono</label>
            <input class="form-control" formControlName="telefono"
                   placeholder="809-555-5555">
            <div *ngIf="f['telefono'].touched && f['telefono'].errors?.['pattern']"
                 class="text-danger small mt-1">Formato: 809-555-5555</div>
          </div>

          <div class="col-md-6">
            <label class="form-label fw-bold">Motivo *</label>
            <select class="form-select" formControlName="motivo">
              <option value="">Selecciona...</option>
              <option value="garantia">Reclamo de Garantía</option>
              <option value="cotizacion">Cotización Empresarial</option>
              <option value="duda">Duda General</option>
            </select>
            <div *ngIf="f['motivo'].touched && f['motivo'].errors?.['required']"
                 class="text-danger small mt-1">Selecciona un motivo.</div>
          </div>

          <div class="col-12">
            <label class="form-label fw-bold">Mensaje *</label>
            <textarea class="form-control" formControlName="mensaje"
                      rows="4" placeholder="Escribe tu mensaje..."></textarea>
            <div *ngIf="f['mensaje'].touched && f['mensaje'].errors?.['required']"
                 class="text-danger small mt-1">Obligatorio.</div>
            <div *ngIf="f['mensaje'].touched && f['mensaje'].errors?.['minlength']"
                 class="text-danger small mt-1">Mínimo 10 caracteres.</div>
          </div>

          <div class="col-12">
            <label class="form-label fw-bold">
              Presupuesto estimado:
              {{ form.get('presupuesto')?.value | currency:'USD':'symbol':'1.0-0' }}
            </label>
            <input type="range" class="form-range"
                   min="100" max="10000" step="100"
                   formControlName="presupuesto">
          </div>

        </div>

        <button type="submit" class="btn btn-primary-ts mt-4 px-5"
                [disabled]="form.invalid || enviado">
          {{ enviado ? '✔ Ticket enviado' : 'Enviar Ticket' }}
        </button>

        <div *ngIf="enviado" class="alert alert-success mt-3">
          ✔ Tu ticket fue enviado. ID: <strong>{{ ticketId }}</strong>
        </div>
      </form>
    </div>
  `
})
export class ContactoComponent implements OnInit {
  form!:   FormGroup;
  enviado  = false;
  ticketId = '';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre:      ['', [Validators.required, Validators.minLength(2)]],
      email:       ['', [Validators.required, Validators.email]],
      telefono:    ['', Validators.pattern(/^\d{3}-\d{3}-\d{4}$/)],
      motivo:      ['', Validators.required],
      mensaje:     ['', [Validators.required, Validators.minLength(10)]],
      presupuesto: [1000]
    });
  }

  get f() { return this.form.controls; }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.ticketId = 'TCK-' + Math.floor(10000 + Math.random() * 90000);
    this.enviado  = true;
    setTimeout(() => {
      this.form.reset({ presupuesto: 1000 });
      this.enviado = false;
    }, 4000);
  }
}