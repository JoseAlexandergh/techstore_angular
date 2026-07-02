import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav style="background:var(--color-primario);padding:14px 0;
                box-shadow:0 2px 8px rgba(0,0,0,0.2);">
      <div class="container d-flex justify-content-between align-items-center">

        <a class="text-white fw-bold fs-5 text-decoration-none" routerLink="/">
          TechStore
        </a>

        <div class="d-flex align-items-center gap-4">
          <a class="text-white text-decoration-none small fw-500"
             routerLink="/"
             routerLinkActive="fw-bold"
             [routerLinkActiveOptions]="{exact:true}">
            Inicio
          </a>
          <a class="text-white text-decoration-none small"
             routerLink="/productos"
             routerLinkActive="fw-bold">
            Catalogo
          </a>
          <a class="text-white text-decoration-none small"
             routerLink="/contacto"
             routerLinkActive="fw-bold">
            Contacto
          </a>
          <a class="text-white text-decoration-none small"
             routerLink="/historial"
             routerLinkActive="fw-bold"
             *ngIf="logueado">
            Historial
          </a>
          <a class="text-white text-decoration-none small"
             routerLink="/admin"
             routerLinkActive="fw-bold"
             *ngIf="logueado">
            Admin
          </a>
          <span class="text-white small opacity-75" *ngIf="logueado">
            {{ nombreUsuario }}
          </span>
        </div>

      </div>
    </nav>
  `
})
export class NavbarComponent implements OnInit {
  conteo        = 0;
  logueado      = false;
  nombreUsuario = '';

  constructor(
    private carritoService: CarritoService,
    private authService:    AuthService
  ) {}

  ngOnInit(): void {
    this.carritoService.items$.subscribe(items => {
      this.conteo = items.reduce((s, i) => s + i.cantidad, 0);
    });
    this.authService.usuario$.subscribe(u => {
      this.logueado      = !!u;
      this.nombreUsuario = u?.nombre ?? '';
    });
  }
}