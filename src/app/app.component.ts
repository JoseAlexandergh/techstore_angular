import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { CarritoService } from './services/carrito.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NavbarComponent, FooterComponent, CommonModule],
  template: `
    <app-navbar></app-navbar>

    <main class="container-fluid px-0">
      <router-outlet></router-outlet>
    </main>

    <!-- Botón flotante carrito -->
    <a routerLink="/carrito"
       class="position-fixed text-decoration-none d-flex align-items-center
              justify-content-center"
       style="bottom:28px;right:28px;width:60px;height:60px;border-radius:50%;
              background:var(--color-primario);color:white;font-size:1.6rem;
              box-shadow:0 6px 20px rgba(0,0,0,0.3);z-index:9000;">
      🛒
      <span *ngIf="conteo > 0"
            class="position-absolute"
            style="top:0;right:0;background:var(--color-acento);color:white;
                   border-radius:50%;width:22px;height:22px;font-size:0.7rem;
                   font-weight:700;display:flex;align-items:center;
                   justify-content:center;">
        {{ conteo }}
      </span>
    </a>

    <app-footer></app-footer>
  `
})
export class AppComponent implements OnInit {
  conteo = 0;

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    this.carritoService.items$.subscribe(items => {
      this.conteo = items.reduce((s, i) => s + i.cantidad, 0);
    });
  }
}