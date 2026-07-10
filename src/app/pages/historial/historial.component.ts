import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface OrdenGuardada {
  numero:  string;
  total:   number;
  subtotal: number;
  impuestos: number;
  fecha:   string;
  cliente: {
    nombre:    string;
    email:     string;
    telefono:  string;
    direccion: string;
    tarjeta:   string;
  };
}

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  template: `

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#7C3AED,#4F46E5);
                padding:40px 0 32px;">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center
                    flex-wrap gap-3">
          <div>
            <h1 class="fw-bold text-white mb-1" style="font-size:2rem;">
              Historial de Compras
            </h1>
            <p class="mb-0" style="color:rgba(255,255,255,0.75);
                                   font-size:0.95rem;">
              Todas tus ordenes en un solo lugar
            </p>
          </div>
          <div class="d-flex gap-2 flex-wrap">
            <a routerLink="/"
               class="btn btn-outline-light btn-sm fw-bold px-3">
              Inicio
            </a>
            <a routerLink="/productos"
               class="btn btn-outline-light btn-sm fw-bold px-3">
              Catalogo
            </a>
            <a routerLink="/carrito"
               class="btn btn-warning btn-sm fw-bold px-3">
              Mi Carrito
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="container py-5">

      <!-- NO REGISTRADO -->
      <div *ngIf="!logueado"
           class="text-center py-5">
        <div class="mx-auto mb-4 d-flex align-items-center
                    justify-content-center rounded-circle"
             style="width:100px;height:100px;
                    background:linear-gradient(135deg,#EDE9FE,#DDD6FE);">
          <span style="font-size:3rem;">&#128274;</span>
        </div>
        <h3 class="fw-bold mb-2" style="color:#7C3AED;">
          Acceso restringido
        </h3>
        <p class="text-muted mb-4" style="max-width:400px;margin:0 auto;">
          Para ver tu historial de compras necesitas iniciar sesion
          en tu cuenta de DXTechStore.
        </p>
        <a routerLink="/"
           [queryParams]="{loginRequerido: true}"
           class="btn fw-bold px-5 py-3"
           style="background:linear-gradient(135deg,#7C3AED,#4F46E5);
                  color:white;border-radius:10px;font-size:1rem;
                  box-shadow:0 4px 16px rgba(124,58,237,0.3);">
          Iniciar sesion
        </a>
        <div class="mt-4">
          <a routerLink="/productos"
             class="text-decoration-none"
             style="color:#7C3AED;font-weight:600;">
            O explorar el catalogo sin registrarse &rarr;
          </a>
        </div>
      </div>

      <!-- REGISTRADO -->
      <div *ngIf="logueado">

        <!-- Bienvenida usuario -->
        <div class="d-flex align-items-center gap-3 mb-5 p-4 rounded-4"
             style="background:linear-gradient(135deg,#F5F3FF,#EDE9FE);
                    border:1px solid #DDD6FE;">
          <div class="d-flex align-items-center justify-content-center
                      rounded-circle fw-bold text-white"
               style="width:56px;height:56px;min-width:56px;
                      background:linear-gradient(135deg,#7C3AED,#4F46E5);
                      font-size:1.3rem;">
            {{ iniciales }}
          </div>
          <div>
            <h5 class="fw-bold mb-0" style="color:#7C3AED;">
              Hola, {{ nombreUsuario }}
            </h5>
            <p class="text-muted mb-0 small">{{ emailUsuario }}</p>
          </div>
          <div class="ms-auto text-end">
            <div class="fw-bold fs-5" style="color:#7C3AED;">
              {{ ordenes.length }}
            </div>
            <div class="text-muted small">
              orden{{ ordenes.length !== 1 ? 'es' : '' }} realizada{{ ordenes.length !== 1 ? 's' : '' }}
            </div>
          </div>
        </div>

        <!-- SIN COMPRAS -->
        <div *ngIf="ordenes.length === 0" class="text-center py-5">
          <div class="mx-auto mb-4 d-flex align-items-center
                      justify-content-center rounded-circle"
               style="width:100px;height:100px;background:#F1F5F9;">
            <span style="font-size:3rem;">&#128230;</span>
          </div>
          <h4 class="fw-bold mb-2" style="color:var(--color-primario);">
            Aun no tienes compras
          </h4>
          <p class="text-muted mb-4" style="max-width:380px;margin:0 auto;">
            Cuando realices una compra, apareceran aqui todos los detalles
            de tus ordenes.
          </p>
          <a routerLink="/productos"
             class="btn btn-primary-ts px-5 py-3 fw-bold"
             style="border-radius:10px;">
            Explorar catalogo
          </a>
        </div>

        <!-- CON COMPRAS -->
        <div *ngIf="ordenes.length > 0">

          <!-- Resumen total -->
          <div class="row g-3 mb-5">
            <div class="col-md-4">
              <div class="p-4 rounded-4 text-center h-100"
                   style="background:linear-gradient(135deg,#EFF6FF,#DBEAFE);
                          border:1px solid #BFDBFE;">
                <div class="fw-bold fs-2"
                     style="color:var(--color-primario);">
                  {{ ordenes.length }}
                </div>
                <div class="text-muted small mt-1">
                  Total de ordenes
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="p-4 rounded-4 text-center h-100"
                   style="background:linear-gradient(135deg,#F0FDF4,#DCFCE7);
                          border:1px solid #BBF7D0;">
                <div class="fw-bold fs-2" style="color:#065F46;">
                  {{ totalGastado | currency:'USD':'symbol':'1.2-2' }}
                </div>
                <div class="text-muted small mt-1">
                  Total gastado
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="p-4 rounded-4 text-center h-100"
                   style="background:linear-gradient(135deg,#FFF7ED,#FFEDD5);
                          border:1px solid #FED7AA;">
                <div class="fw-bold fs-2" style="color:#92400E;">
                  {{ ultimaFecha }}
                </div>
                <div class="text-muted small mt-1">
                  Ultima compra
                </div>
              </div>
            </div>
          </div>

          <!-- Lista de ordenes -->
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold mb-0" style="color:var(--color-primario);">
              Tus ordenes
            </h5>
            <button class="btn btn-outline-danger btn-sm px-3 fw-bold"
                    (click)="confirmarBorrar()">
              Borrar historial
            </button>
          </div>

          <div *ngFor="let orden of ordenes; let i = index"
               class="card border-0 shadow-sm mb-3 overflow-hidden">

            <!-- Cabecera orden -->
            <div class="p-4"
                 style="background:linear-gradient(135deg,
                        var(--color-primario),var(--color-secundario));
                        color:white;">
              <div class="d-flex justify-content-between
                          align-items-start flex-wrap gap-2">
                <div>
                  <span class="badge mb-1"
                        style="background:rgba(255,255,255,0.2);
                               font-size:0.7rem;letter-spacing:1px;">
                    ORDEN #{{ i + 1 }}
                  </span>
                  <h5 class="fw-bold mb-0">{{ orden.numero }}</h5>
                  <p class="mb-0 small" style="opacity:0.8;">
                    {{ orden.fecha }}
                  </p>
                </div>
                <div class="text-end">
                  <div class="fw-bold fs-4">
                    {{ orden.total | currency:'USD':'symbol':'1.2-2' }}
                  </div>
                  <span class="badge"
                        style="background:rgba(255,255,255,0.2);">
                    Entregado
                  </span>
                </div>
              </div>
            </div>

            <!-- Cuerpo orden -->
            <div class="p-4">
              <div class="row g-3">

                <!-- Datos cliente -->
                <div class="col-md-6">
                  <h6 class="fw-bold mb-3 small text-uppercase"
                      style="color:var(--color-primario);
                             letter-spacing:0.5px;">
                    Datos del cliente
                  </h6>
                  <div class="d-flex justify-content-between
                              border-bottom pb-2 mb-2 small">
                    <span class="text-muted">Nombre</span>
                    <span class="fw-bold">{{ orden.cliente?.nombre }}</span>
                  </div>
                  <div class="d-flex justify-content-between
                              border-bottom pb-2 mb-2 small">
                    <span class="text-muted">Email</span>
                    <span class="fw-bold">{{ orden.cliente?.email }}</span>
                  </div>
                  <div class="d-flex justify-content-between
                              border-bottom pb-2 mb-2 small">
                    <span class="text-muted">Telefono</span>
                    <span class="fw-bold">{{ orden.cliente?.telefono }}</span>
                  </div>
                  <div class="d-flex justify-content-between small">
                    <span class="text-muted">Direccion</span>
                    <span class="fw-bold">{{ orden.cliente?.direccion }}</span>
                  </div>
                </div>

                <!-- Resumen pago -->
                <div class="col-md-6">
                  <h6 class="fw-bold mb-3 small text-uppercase"
                      style="color:var(--color-primario);
                             letter-spacing:0.5px;">
                    Resumen de pago
                  </h6>
                  <div class="d-flex justify-content-between
                              border-bottom pb-2 mb-2 small">
                    <span class="text-muted">Subtotal</span>
                    <span>
                      {{ orden.subtotal | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>
                  <div class="d-flex justify-content-between
                              border-bottom pb-2 mb-2 small">
                    <span class="text-muted">ITBIS (18%)</span>
                    <span>
                      {{ orden.impuestos | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>
                  <div class="d-flex justify-content-between small fw-bold">
                    <span>Total</span>
                    <span style="color:var(--color-primario);">
                      {{ orden.total | currency:'USD':'symbol':'1.2-2' }}
                    </span>
                  </div>

                  <!-- Tarjeta enmascarada -->
                  <div class="mt-3 p-3 rounded-3 small"
                       style="background:#F8FAFC;border:1px solid #E2E8F0;">
                    <span class="text-muted">Pagado con: </span>
                    <span class="fw-bold">
                      **** **** ****
                      {{ orden.cliente?.tarjeta?.slice(-4) }}
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          <!-- Botones abajo -->
          <div class="d-flex gap-3 mt-4 flex-wrap">
            <a routerLink="/productos"
               class="btn btn-primary-ts px-4 py-2 fw-bold">
              Seguir comprando
            </a>
            <button class="btn btn-outline-danger px-4 py-2 fw-bold"
                    (click)="confirmarBorrar()">
              Borrar historial
            </button>
          </div>

        </div>
      </div>
    </div>

    <!-- Modal confirmar borrar -->
    <div *ngIf="mostrarConfirmar"
         class="position-fixed top-0 start-0 w-100 h-100 d-flex
                align-items-center justify-content-center"
         style="background:rgba(0,0,0,0.5);z-index:9999;">
      <div class="bg-white rounded-4 p-4 shadow-lg text-center"
           style="max-width:380px;width:90%;">
        <div style="font-size:3rem;">&#9888;&#65039;</div>
        <h5 class="fw-bold mt-2 mb-1" style="color:#991B1B;">
          Borrar historial
        </h5>
        <p class="text-muted mb-4">
          Esta accion eliminara todas tus ordenes guardadas.
          No se puede deshacer.
        </p>
        <div class="d-flex gap-2 justify-content-center">
          <button class="btn btn-outline-secondary px-4"
                  (click)="mostrarConfirmar = false">
            Cancelar
          </button>
          <button class="btn btn-danger px-4 fw-bold"
                  (click)="borrarHistorial()">
            Si, borrar todo
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div *ngIf="toastVisible"
         class="position-fixed bottom-0 end-0 m-4 p-3 rounded-3
                text-white fw-bold"
         style="background:#065F46;z-index:9999;min-width:240px;">
      {{ toastMsg }}
    </div>
  `
})
export class HistorialComponent implements OnInit {
  logueado         = false;
  nombreUsuario    = '';
  emailUsuario     = '';
  iniciales        = '';
  ordenes:         OrdenGuardada[] = [];
  totalGastado     = 0;
  ultimaFecha      = '-';
  mostrarConfirmar = false;
  toastVisible     = false;
  toastMsg         = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.usuario$.subscribe(u => {
      this.logueado      = !!u;
      this.nombreUsuario = u?.nombre ?? '';
      this.emailUsuario  = u?.email  ?? '';
      this.iniciales     = u
        ? u.nombre.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
        : '';

      if (this.logueado) {
        this.cargarOrdenes();
      }
    });
  }

  cargarOrdenes(): void {
    const raw = localStorage.getItem('techstore_ultima_orden');
    if (raw) {
      try {
        const orden = JSON.parse(raw) as OrdenGuardada;
        this.ordenes     = [orden];
        this.totalGastado = orden.total;
        this.ultimaFecha  = orden.fecha;
      } catch { this.ordenes = []; }
    } else {
      this.ordenes = [];
    }
  }

  confirmarBorrar(): void {
    this.mostrarConfirmar = true;
  }

  borrarHistorial(): void {
    localStorage.removeItem('techstore_ultima_orden');
    this.ordenes         = [];
    this.totalGastado    = 0;
    this.ultimaFecha     = '-';
    this.mostrarConfirmar = false;
    this.toastMsg        = 'Historial borrado correctamente';
    this.toastVisible    = true;
    setTimeout(() => this.toastVisible = false, 3000);
  }
}