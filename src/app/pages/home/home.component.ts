import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Producto } from '../../models/productos';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCardComponent],
  template: `
    <!-- Banner -->
    <section class="py-5 text-white text-center"
             style="background:linear-gradient(135deg,var(--color-primario),var(--color-secundario));">
      <div class="container">
        <h1 class="display-5 fw-bold mb-3">🚀 Bienvenido a TechStore</h1>
        <p class="lead mb-4">Innovación y tecnología en tus manos.</p>
        <div class="d-flex gap-3 justify-content-center flex-wrap">
          <a routerLink="/productos" class="btn btn-warning fw-bold px-4 py-2">
            Ver Catálogo
          </a>
          <button *ngIf="!usuarioLogueado"
                  class="btn btn-outline-light fw-bold px-4 py-2"
                  (click)="mostrarLogin = true">
            Iniciar sesión
          </button>
          <button *ngIf="usuarioLogueado"
                  class="btn btn-outline-light fw-bold px-4 py-2"
                  (click)="cerrarSesion()">
            Cerrar sesión ({{ nombreUsuario }})
          </button>
        </div>
      </div>
    </section>

    <!-- Login modal -->
    <div *ngIf="mostrarLogin"
         class="position-fixed top-0 start-0 w-100 h-100 d-flex
                align-items-center justify-content-center"
         style="background:rgba(0,0,0,0.5);z-index:9999;">
      <div class="bg-white rounded-4 p-4 shadow-lg" style="width:340px;">
        <h5 class="fw-bold mb-3" style="color:var(--color-primario);">
          Iniciar sesión
        </h5>
        <input class="form-control mb-2" placeholder="Tu nombre"
               [(ngModel)]="loginNombre">
        <input class="form-control mb-3" placeholder="Tu email" type="email"
               [(ngModel)]="loginEmail">
        <button class="btn btn-primary-ts w-100 mb-2"
                (click)="iniciarSesion()">
          Entrar
        </button>
        <button class="btn btn-outline-secondary w-100"
                (click)="mostrarLogin = false">
          Cancelar
        </button>
      </div>
    </div>

    <!-- Categorías -->
    <section class="py-4 bg-white border-bottom">
      <div class="container">
        <div class="row g-3 text-center">
          <div class="col-6 col-md-3" *ngFor="let cat of categorias">
            <a [routerLink]="['/productos']"
               [queryParams]="{categoria: cat.valor}"
               class="text-decoration-none text-dark">
              <div class="p-3 rounded border h-100">
                <div style="font-size:2rem;">{{ cat.icono }}</div>
                <p class="mb-0 small fw-bold mt-1">{{ cat.nombre }}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Tema oscuro -->
    <div class="container mt-3 text-end">
      <div class="form-check form-switch d-inline-flex align-items-center gap-2">
        <input class="form-check-input" type="checkbox" id="temaOscuro"
               [checked]="temaOscuro"
               (change)="toggleTema()">
        <label class="form-check-label small" for="temaOscuro">
          {{ temaOscuro ? '🌙 Modo oscuro' : '☀️ Modo claro' }}
        </label>
      </div>
    </div>

    <!-- Top Ventas -->
    <section class="py-5">
      <div class="container">
        <h2 class="fw-bold mb-4" style="color:var(--color-primario);">
          🔥 Top Ventas de la Semana
        </h2>
        <div class="row g-4">
          <div class="col-sm-6 col-md-4 col-lg-3"
               *ngFor="let p of destacados">
            <app-product-card
              [producto]="p"
              (agregado)="agregarAlCarrito($event)">
            </app-product-card>
          </div>
        </div>
      </div>
    </section>

    <!-- Navegación rápida -->
    <section class="py-5 border-top">
      <div class="container">
        <h4 class="fw-bold mb-4 text-center" style="color:var(--color-primario);">
          ¿A dónde quieres ir?
        </h4>
        <div class="row g-3 justify-content-center">

          <div class="col-6 col-md-3">
            <a routerLink="/productos"
               class="d-flex flex-column align-items-center justify-content-center
                      text-decoration-none p-4 rounded-3 h-100"
               style="background:var(--color-primario);color:white;transition:transform 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-4px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span style="font-size:2.5rem;">🛍️</span>
              <span class="fw-bold mt-2">Catálogo</span>
              <small class="opacity-75 text-center">Ver todos los productos</small>
            </a>
          </div>

          <div class="col-6 col-md-3">
            <a routerLink="/carrito"
               class="d-flex flex-column align-items-center justify-content-center
                      text-decoration-none p-4 rounded-3 h-100"
               style="background:#065F46;color:white;transition:transform 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-4px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span style="font-size:2.5rem;">🛒</span>
              <span class="fw-bold mt-2">Mi Carrito</span>
              <small class="opacity-75 text-center">Ver productos añadidos</small>
            </a>
          </div>

          <div class="col-6 col-md-3">
            <a routerLink="/contacto"
               class="d-flex flex-column align-items-center justify-content-center
                      text-decoration-none p-4 rounded-3 h-100"
               style="background:#1D4ED8;color:white;transition:transform 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-4px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span style="font-size:2.5rem;">📬</span>
              <span class="fw-bold mt-2">Contacto</span>
              <small class="opacity-75 text-center">Envíanos un mensaje</small>
            </a>
          </div>

          <div class="col-6 col-md-3">
            <a routerLink="/checkout"
               class="d-flex flex-column align-items-center justify-content-center
                      text-decoration-none p-4 rounded-3 h-100"
               style="background:#92400E;color:white;transition:transform 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-4px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span style="font-size:2.5rem;">💳</span>
              <span class="fw-bold mt-2">Checkout</span>
              <small class="opacity-75 text-center">Finalizar compra</small>
            </a>
          </div>

        </div>
      </div>
    </section>

    <!-- Toast -->
    <div *ngIf="toastVisible"
         class="position-fixed bottom-0 end-0 m-4 p-3 rounded text-white fw-bold"
         style="background:#065F46;z-index:9999;min-width:220px;">
      ✔ {{ toastMsg }}
    </div>
  `
})
export class HomeComponent implements OnInit {
  destacados:     Producto[] = [];
  cargando        = true;
  toastVisible    = false;
  toastMsg        = '';
  mostrarLogin    = false;
  loginNombre     = '';
  loginEmail      = '';
  usuarioLogueado = false;
  nombreUsuario   = '';
  temaOscuro      = false;

  categorias = [
    { nombre: 'Laptops',     valor: 'laptops',     icono: '💻' },
    { nombre: 'Smartphones', valor: 'smartphones', icono: '📱' },
    { nombre: 'Audio',       valor: 'audio',       icono: '🎧' },
    { nombre: 'Gaming',      valor: 'gaming',      icono: '🎮' },
  ];

  constructor(
    private productoService: ProductoService,
    private carritoService:  CarritoService,
    private authService:     AuthService,
    private route:           ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.productoService.obtenerProductos().subscribe({
      next: productos => {
        this.destacados = productos.filter(p => p.destacado);
        this.cargando   = false;
      },
      error: () => { this.cargando = false; }
    });

    this.authService.usuario$.subscribe(u => {
      this.usuarioLogueado = !!u;
      this.nombreUsuario   = u?.nombre ?? '';
    });

    this.temaOscuro = localStorage.getItem('techstore_tema') === 'oscuro';
    this.aplicarTema();

    this.route.queryParams.subscribe(params => {
      if (params['loginRequerido']) {
        this.mostrarLogin = true;
        this.mostrarToast('Inicia sesión para continuar');
      }
    });
  }

  iniciarSesion(): void {
    if (!this.loginNombre || !this.loginEmail) return;
    this.authService.login(this.loginNombre, this.loginEmail);
    this.mostrarLogin = false;
    this.loginNombre  = '';
    this.loginEmail   = '';
    this.mostrarToast('Sesión iniciada. ¡Bienvenido, ' + this.nombreUsuario + '!');
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.mostrarToast('Sesión cerrada correctamente');
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregar(producto);
    this.mostrarToast('"' + producto.nombre + '" añadido al carrito');
  }

  toggleTema(): void {
    this.temaOscuro = !this.temaOscuro;
    localStorage.setItem('techstore_tema', this.temaOscuro ? 'oscuro' : 'claro');
    this.aplicarTema();
  }

  private aplicarTema(): void {
    document.body.classList.toggle('dark-theme', this.temaOscuro);
  }

  private mostrarToast(msg: string): void {
    this.toastMsg     = msg;
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3000);
  }
}