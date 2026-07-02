import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

interface OrdenGuardada {
  numero:  string;
  total:   number;
  fecha:   string;
  cliente: { nombre: string; email: string; direccion: string };
}

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  template: `
    <div class="container py-5" style="max-width:700px;">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="fw-bold mb-0" style="color:var(--color-primario);">
          📦 Historial de Compras
        </h2>
        <a routerLink="/productos" class="btn btn-outline-primary btn-sm">
          Seguir comprando
        </a>
      </div>

      <!-- Sin historial -->
      <div *ngIf="ordenes.length === 0" class="text-center py-5">
        <div style="font-size:4rem;">📭</div>
        <h4 class="text-muted mt-3">Aún no tienes compras</h4>
        <p class="text-muted">¡Explora el catálogo y haz tu primera compra!</p>
        <a routerLink="/productos" class="btn btn-primary-ts mt-2">Ver Catálogo</a>
      </div>

      <!-- Lista de órdenes -->
      <div *ngFor="let orden of ordenes"
           class="card border-0 shadow-sm mb-3 p-4">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <span class="badge mb-2"
                  style="background:var(--color-secundario);">
              {{ orden.numero }}
            </span>
            <h6 class="fw-bold mb-1">{{ orden.cliente?.nombre ?? 'Cliente' }}</h6>
            <p class="text-muted small mb-0">{{ orden.cliente?.email ?? '' }}</p>
            <p class="text-muted small mb-0">
              📍 {{ orden.cliente?.direccion ?? '' }}
            </p>
            <p class="text-muted small mb-0 mt-1">
              🗓 {{ fechaComoDate(orden.fecha) | date:'longDate' }}
            </p>
          </div>
          <div class="text-end">
            <div class="fw-bold fs-5" style="color:var(--color-primario);">
              {{ orden.total | currency:'USD':'symbol':'1.2-2' }}
            </div>
            <div class="text-muted small">{{ orden.fecha }}</div>
            <span class="badge bg-success mt-1">✔ Entregado</span>
          </div>
        </div>
      </div>

      <!-- Resumen total -->
      <div *ngIf="ordenes.length > 0"
           class="card border-0 shadow-sm p-3 mt-2"
           style="background:var(--color-primario);color:white;">
        <div class="d-flex justify-content-between fw-bold">
          <span>Total gastado ({{ ordenes.length }} orden/es):</span>
          <span>{{ totalGastado | currency:'USD':'symbol':'1.2-2' }}</span>
        </div>
      </div>
    </div>
  `
})
export class HistorialComponent implements OnInit {
  ordenes:     OrdenGuardada[] = [];
  totalGastado = 0;

  ngOnInit(): void {
    const ultima = localStorage.getItem('techstore_ultima_orden');
    if (ultima) {
      const orden      = JSON.parse(ultima) as OrdenGuardada;
      this.ordenes     = [orden];
      this.totalGastado = orden.total;
    }
  }

  fechaComoDate(fechaStr: string): Date {
    return new Date(fechaStr);
  }
}