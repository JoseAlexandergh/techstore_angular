import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="mt-5 py-4" style="background:var(--color-primario);color:white;">
      <div class="container d-flex flex-wrap justify-content-between align-items-center gap-3">
        <address style="font-style:normal;margin:0;">
          Av. San Vicente, Santo Domingo Este, RD.
        </address>
        <small>© 2026 TechStore Online.</small>
      </div>
    </footer>
  `
})
export class FooterComponent {}