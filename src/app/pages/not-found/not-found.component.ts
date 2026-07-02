import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="text-center py-5 mt-5">
      <h1 style="font-size:8rem;font-weight:700;color:var(--color-primario);
                 text-shadow:4px 4px 0 var(--color-acento);">
        404
      </h1>
      <h3 class="text-muted">¡Cortocircuito inesperado!</h3>
      <p class="text-muted">La página que buscas no existe o fue desconectada.</p>
      <a routerLink="/" class="btn btn-primary-ts mt-3 px-5">
        🏠 Volver al inicio
      </a>
    </div>
  `
})
export class NotFoundComponent {}