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

    <!-- HERO BANNER -->
    <div class="position-relative overflow-hidden" style="height:520px;">
      <img src="assets/img/bannershow.jpg"
           alt="TechStore Banner"
           style="width:100%;height:100%;object-fit:cover;
                  object-position:center;display:block;">
      <div class="position-absolute top-0 start-0 w-100 h-100"
           style="background:linear-gradient(
                    to right,
                    rgba(15,23,42,0.88) 0%,
                    rgba(15,23,42,0.55) 55%,
                    rgba(15,23,42,0.15) 100%);"></div>
      <div class="position-absolute top-0 start-0 w-100 h-100
                  d-flex align-items-center">
        <div class="container">
          <div class="col-lg-7">
            <span class="d-inline-block mb-3 px-3 py-1 rounded-pill fw-bold"
                  style="background:var(--color-acento);color:white;
                         font-size:0.78rem;letter-spacing:1.5px;
                         text-transform:uppercase;">
              Tecnologia de elite
            </span>
            <h1 style="font-size:3.2rem;font-weight:900;color:white;
                       line-height:1.1;
                       text-shadow:0 2px 20px rgba(0,0,0,0.4);">
              DX<span style="color:var(--color-acento);">Tech</span>Store
            </h1>
            <p style="font-size:1.15rem;color:rgba(255,255,255,0.85);
                      margin-top:12px;margin-bottom:28px;max-width:480px;
                      line-height:1.6;">
              Donde el rendimiento se convierte en estilo de vida.
              Los mejores equipos, al mejor precio.
            </p>
            <div class="d-flex gap-3 flex-wrap">
              <a routerLink="/productos"
                 class="btn btn-warning fw-bold px-5 py-3"
                 style="border-radius:10px;font-size:1rem;
                        box-shadow:0 4px 16px rgba(245,158,11,0.4);">
                Ver Catalogo
              </a>
              <button *ngIf="!usuarioLogueado"
                      class="btn btn-outline-light fw-bold px-5 py-3"
                      style="border-radius:10px;font-size:1rem;"
                      (click)="mostrarLogin = true">
                Iniciar sesion
              </button>
              <button *ngIf="usuarioLogueado"
                      class="btn btn-outline-light fw-bold px-4 py-3"
                      style="border-radius:10px;font-size:0.95rem;"
                      (click)="cerrarSesion()">
                {{ nombreUsuario }} - Salir
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="position-absolute bottom-0 start-50 translate-middle-x mb-3
                  d-flex flex-column align-items-center"
           style="color:rgba(255,255,255,0.5);font-size:0.75rem;">
        <span>Scroll</span>
        <span style="font-size:1.2rem;">v</span>
      </div>
    </div>

    <!-- Login modal -->
    <div *ngIf="mostrarLogin"
         class="position-fixed top-0 start-0 w-100 h-100 d-flex
                align-items-center justify-content-center"
         style="background:rgba(0,0,0,0.6);z-index:9999;">
      <div class="bg-white rounded-4 p-4 shadow-lg" style="width:360px;">
        <h5 class="fw-bold mb-1" style="color:var(--color-primario);">
          Iniciar sesion
        </h5>
        <p class="text-muted small mb-3">
          Accede para desbloquear todas las funciones
        </p>
        <input class="form-control mb-2" placeholder="Nombre completo"
               [(ngModel)]="loginNombre">
        <input class="form-control mb-1" placeholder="Correo electronico"
               type="email" [(ngModel)]="loginEmail">
        <p *ngIf="loginError" class="text-danger small mb-2 mt-1">
          {{ loginError }}
        </p>
        <button class="btn btn-primary-ts w-100 mb-2 mt-2 py-2 fw-bold"
                (click)="iniciarSesion()">
          Entrar
        </button>
        <button class="btn btn-outline-secondary w-100"
                (click)="mostrarLogin = false; loginError = ''">
          Cancelar
        </button>
      </div>
    </div>

    <!-- Stats -->
    <section style="background:var(--color-primario);">
      <div class="container">
        <div class="row text-white text-center py-3">
          <div class="col-6 col-md-3 py-2 border-end border-opacity-25 border-white">
            <div class="fw-bold fs-4">15+</div>
            <div style="font-size:0.8rem;opacity:0.75;">Productos disponibles</div>
          </div>
          <div class="col-6 col-md-3 py-2 border-end border-opacity-25 border-white">
            <div class="fw-bold fs-4">6</div>
            <div style="font-size:0.8rem;opacity:0.75;">Categorias</div>
          </div>
          <div class="col-6 col-md-3 py-2 border-end border-opacity-25 border-white">
            <div class="fw-bold fs-4">100%</div>
            <div style="font-size:0.8rem;opacity:0.75;">Garantia oficial</div>
          </div>
          <div class="col-6 col-md-3 py-2">
            <div class="fw-bold fs-4">Gratis</div>
            <div style="font-size:0.8rem;opacity:0.75;">Envio gratis disponible</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categorias -->
    <section class="py-5" style="background:#F8FAFC;">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold mb-0" style="color:var(--color-primario);">
            Explora por categoria
          </h2>
          <a routerLink="/productos"
             class="text-decoration-none small fw-bold"
             style="color:var(--color-secundario);">
            Ver todo &rarr;
          </a>
        </div>
        <div class="row g-3">
          <div class="col-6 col-md-3" *ngFor="let cat of categorias">
            <a [routerLink]="['/productos']"
               [queryParams]="{categoria: cat.valor}"
               class="text-decoration-none d-block h-100">
              <div class="p-4 rounded-3 h-100 text-center"
                   style="background:white;border:1px solid #E2E8F0;
                          transition:all 0.25s;cursor:pointer;"
                   (mouseover)="$any($event.currentTarget).style.transform='translateY(-4px)';
                                $any($event.currentTarget).style.boxShadow='0 8px 24px rgba(37,99,235,0.12)';
                                $any($event.currentTarget).style.borderColor='var(--color-secundario)'"
                   (mouseout)="$any($event.currentTarget).style.transform='translateY(0)';
                               $any($event.currentTarget).style.boxShadow='none';
                               $any($event.currentTarget).style.borderColor='#E2E8F0'">
                <div style="font-size:2.8rem;margin-bottom:8px;">
                  {{ cat.icono }}
                </div>
                <p class="mb-0 fw-bold" style="color:var(--color-primario);">
                  {{ cat.nombre }}
                </p>
                <p class="mb-0 small text-muted mt-1">{{ cat.descripcion }}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Tema oscuro -->
    <div class="container py-3 text-end">
      <div class="form-check form-switch d-inline-flex align-items-center gap-2">
        <input class="form-check-input" type="checkbox" id="temaOscuro"
               [checked]="temaOscuro" (change)="toggleTema()">
        <label class="form-check-label small fw-bold" for="temaOscuro">
          {{ temaOscuro ? 'Modo oscuro' : 'Modo claro' }}
        </label>
      </div>
    </div>

    <!-- Top Ventas -->
    <section class="py-5">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center
                    mb-4 flex-wrap gap-2">
          <div>
            <h2 class="fw-bold mb-1" style="color:var(--color-primario);">
              Top Ventas de la Semana
            </h2>
            <p class="text-muted mb-0 small">
              Los productos mas populares de nuestro catalogo
            </p>
          </div>
          <a routerLink="/productos"
             class="btn btn-outline-primary btn-sm px-4 fw-bold">
            Ver todos &rarr;
          </a>
        </div>
        <div class="row g-4">
          <div class="col-sm-6 col-md-4 col-lg-3"
               *ngFor="let p of destacados">
            <app-product-card [producto]="p"
                              (agregado)="agregarAlCarrito($event)">
            </app-product-card>
          </div>
        </div>
      </div>
    </section>

    <!-- Navegacion rapida -->
    <section class="py-5" style="background:#F8FAFC;">
      <div class="container">
        <h4 class="fw-bold mb-4 text-center"
            style="color:var(--color-primario);">
          A donde quieres ir?
        </h4>
        <div class="row g-3 justify-content-center">
          <div class="col-6 col-md-3">
            <a routerLink="/productos"
               class="d-flex flex-column align-items-center
                      justify-content-center text-decoration-none
                      p-4 rounded-4 h-100"
               style="background:var(--color-primario);color:white;
                      transition:transform 0.2s,box-shadow 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-5px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span class="fw-bold fs-5">Catalogo</span>
              <small class="opacity-75 text-center mt-1">
                Ver todos los productos
              </small>
            </a>
          </div>
          <div class="col-6 col-md-3">
            <a routerLink="/carrito"
               class="d-flex flex-column align-items-center
                      justify-content-center text-decoration-none
                      p-4 rounded-4 h-100"
               style="background:#065F46;color:white;
                      transition:transform 0.2s,box-shadow 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-5px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span class="fw-bold fs-5">Mi Carrito</span>
              <small class="opacity-75 text-center mt-1">
                Ver productos anadidos
              </small>
            </a>
          </div>
          <div class="col-6 col-md-3">
            <a routerLink="/contacto"
               class="d-flex flex-column align-items-center
                      justify-content-center text-decoration-none
                      p-4 rounded-4 h-100"
               style="background:#1D4ED8;color:white;
                      transition:transform 0.2s,box-shadow 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-5px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span class="fw-bold fs-5">Contacto</span>
              <small class="opacity-75 text-center mt-1">
                Envianos un mensaje
              </small>
            </a>
          </div>
          <div class="col-6 col-md-3">
            <a routerLink="/historial"
               class="d-flex flex-column align-items-center
                      justify-content-center text-decoration-none
                      p-4 rounded-4 h-100"
               style="background:#7C3AED;color:white;
                      transition:transform 0.2s,box-shadow 0.2s;"
               (mouseover)="$any($event.currentTarget).style.transform='translateY(-5px)'"
               (mouseout)="$any($event.currentTarget).style.transform='translateY(0)'">
              <span class="fw-bold fs-5">Historial</span>
              <small class="opacity-75 text-center mt-1">
                Mis compras anteriores
              </small>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Toast -->
    <div *ngIf="toastVisible"
         class="position-fixed bottom-0 end-0 m-4 p-3 rounded-3
                text-white fw-bold"
         style="background:#065F46;z-index:9999;min-width:240px;
                box-shadow:0 8px 24px rgba(0,0,0,0.2);">
      {{ toastMsg }}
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
  loginError      = '';
  usuarioLogueado = false;
  nombreUsuario   = '';
  temaOscuro      = false;

  categorias = [
    { nombre: 'Laptops',     valor: 'laptops',
      icono: '&#128187;', descripcion: 'Alto rendimiento' },
    { nombre: 'Smartphones', valor: 'smartphones',
      icono: '&#128241;', descripcion: 'Conectividad total' },
    { nombre: 'Audio',       valor: 'audio',
      icono: '&#127911;', descripcion: 'Sonido premium' },
    { nombre: 'Gaming',      valor: 'gaming',
      icono: '&#127918;', descripcion: 'Experiencia gamer' },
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
        this.mostrarToast('Inicia sesion para continuar');
      }
    });
  }

  iniciarSesion(): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.loginNombre || this.loginNombre.trim().length < 2) {
      this.loginError = 'Ingresa tu nombre completo.';
      return;
    }
    if (!this.loginEmail || !emailRegex.test(this.loginEmail.trim())) {
      this.loginError = 'Ingresa un correo electronico valido.';
      return;
    }
    this.loginError = '';
    this.authService.login(this.loginNombre.trim(), this.loginEmail.trim());
    this.mostrarLogin = false;
    this.loginNombre  = '';
    this.loginEmail   = '';
    this.mostrarToast('Bienvenido, ' + this.nombreUsuario + '!');
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.mostrarToast('Sesion cerrada correctamente');
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregar(producto);
    this.mostrarToast('"' + producto.nombre + '" anadido al carrito');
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