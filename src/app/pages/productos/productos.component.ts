import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { CategoryMenuComponent } from '../../components/category-menu/category-menu.component';
import { Producto } from '../../models/productos';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    ProductCardComponent, SearchBarComponent, CategoryMenuComponent
  ],
  template: `

    <!-- Header del catálogo -->
    <div style="background:linear-gradient(135deg,var(--color-primario),
                var(--color-secundario));padding:40px 0 32px;">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center
                    flex-wrap gap-3">
          <div>
            <h1 class="fw-bold text-white mb-1" style="font-size:2rem;">
              🛍️ Catálogo Completo
            </h1>
            <p class="mb-0" style="color:rgba(255,255,255,0.75);font-size:0.95rem;">
              {{ filtrados.length }} productos disponibles para ti
            </p>
          </div>
          <!-- Navegación rápida -->
          <div class="d-flex gap-2 flex-wrap">
            <a routerLink="/"
               class="btn btn-outline-light btn-sm fw-bold px-3">
              🏠 Inicio
            </a>
            <a routerLink="/carrito"
               class="btn btn-warning btn-sm fw-bold px-3">
              🛒 Mi Carrito
            </a>
            <a routerLink="/contacto"
               class="btn btn-outline-light btn-sm fw-bold px-3">
              📬 Contacto
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="container-fluid px-0">
      <div class="row g-0">

        <!-- Sidebar -->
        <aside class="col-md-3 col-xl-2"
               style="background:white;border-right:1px solid #E2E8F0;
                      min-height:calc(100vh - 120px);">
          <div class="p-4 sticky-top" style="top:0;">

            <h6 class="fw-bold mb-4 text-uppercase"
                style="color:var(--color-primario);letter-spacing:1px;
                       font-size:0.75rem;">
              Filtrar productos
            </h6>

            <!-- Búsqueda -->
            <div class="mb-4">
              <label class="form-label small fw-bold text-muted
                            text-uppercase" style="letter-spacing:0.5px;">
                Búsqueda
              </label>
              <app-search-bar (busqueda)="onBusqueda($event)">
              </app-search-bar>
            </div>

            <!-- Categoría -->
            <div class="mb-4">
              <label class="form-label small fw-bold text-muted
                            text-uppercase mb-2" style="letter-spacing:0.5px;">
                Categoría
              </label>
              <app-category-menu
                [categorias]="categorias"
                [seleccionada]="categoriaSeleccionada"
                (categoriaChange)="onCategoriaChange($event)">
              </app-category-menu>
            </div>

            <!-- Marcas -->
            <div class="mb-4">
              <label class="form-label small fw-bold text-muted
                            text-uppercase mb-2" style="letter-spacing:0.5px;">
                Marca
              </label>
              <div *ngFor="let marca of marcas" class="mb-1">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox"
                         [id]="'marca-' + marca"
                         [value]="marca"
                         (change)="toggleMarca(marca)"
                         [checked]="marcasSeleccionadas.includes(marca)">
                  <label class="form-check-label small text-capitalize"
                         [for]="'marca-' + marca">
                    {{ marca }}
                  </label>
                </div>
              </div>
            </div>

            <!-- Precio -->
            <div class="mb-4">
              <label class="form-label small fw-bold text-muted
                            text-uppercase" style="letter-spacing:0.5px;">
                Precio máximo
              </label>
              <div class="d-flex justify-content-between mb-1">
                <span class="small text-muted">$0</span>
                <span class="small fw-bold"
                      style="color:var(--color-primario);">
                  {{ precioMax | currency:'USD':'symbol':'1.0-0' }}
                </span>
              </div>
              <input type="range" class="form-range"
                     min="0" max="5000" step="50"
                     [(ngModel)]="precioMax"
                     (input)="aplicarFiltros()">
            </div>

            <!-- Botón limpiar -->
            <button class="btn btn-primary-ts w-100 py-2 fw-bold mb-2"
                    (click)="limpiarFiltros()">
              ✖ Limpiar filtros
            </button>

            <!-- Separador -->
            <hr class="my-3">

            <!-- Links navegación sidebar -->
            <p class="small text-muted fw-bold text-uppercase mb-2"
               style="letter-spacing:0.5px;font-size:0.7rem;">
              Ir a
            </p>
            <a routerLink="/"
               class="btn btn-outline-secondary btn-sm w-100 mb-1 text-start">
              🏠 Inicio
            </a>
            <a routerLink="/carrito"
               class="btn btn-sm w-100 mb-1 btn-primary-ts text-start">
              🛒 Mi Carrito
            </a>
            <a routerLink="/checkout"
               class="btn btn-outline-warning btn-sm w-100 mb-1 text-start">
              💳 Checkout
            </a>
            <a routerLink="/contacto"
               class="btn btn-outline-secondary btn-sm w-100 text-start">
              📬 Contacto
            </a>

          </div>
        </aside>

        <!-- Área de resultados -->
        <main class="col-md-9 col-xl-10 p-4">

          <!-- ngSwitch estados -->
          <div [ngSwitch]="estado">

            <!-- Cargando -->
            <div *ngSwitchCase="'cargando'"
                 class="d-flex flex-column align-items-center
                        justify-content-center py-5"
                 style="min-height:400px;">
              <div class="spinner-border mb-3"
                   style="color:var(--color-secundario);
                          width:3rem;height:3rem;"></div>
              <p class="text-muted fw-bold">Cargando productos...</p>
            </div>

            <!-- Error -->
            <div *ngSwitchCase="'error'"
                 class="text-center py-5">
              <div style="font-size:4rem;">⚠️</div>
              <h5 class="text-danger mt-3">Error al cargar productos</h5>
              <p class="text-muted">Verifica tu conexión e intenta de nuevo.</p>
              <button class="btn btn-primary-ts px-4 mt-2"
                      (click)="cargar()">
                Reintentar
              </button>
            </div>

            <!-- Sin resultados -->
            <div *ngSwitchCase="'vacio'"
                 class="text-center py-5">
              <div style="font-size:4rem;">🔍</div>
              <h5 class="mt-3" style="color:var(--color-primario);">
                Sin resultados
              </h5>
              <p class="text-muted">
                No encontramos productos con esos criterios.
              </p>
              <button class="btn btn-primary-ts px-4 mt-2"
                      (click)="limpiarFiltros()">
                Ver todos los productos
              </button>
            </div>

            <!-- Productos -->
            <div *ngSwitchCase="'listo'">

              <!-- Chips de filtros activos -->
              <div *ngIf="hayFiltrosActivos"
                   class="d-flex gap-2 flex-wrap mb-4 align-items-center">
                <span class="small text-muted fw-bold">Filtros activos:</span>
                <span *ngIf="busqueda"
                      class="badge rounded-pill px-3 py-2"
                      style="background:#EFF6FF;color:var(--color-secundario);
                             font-size:0.8rem;">
                  "{{ busqueda }}" ✕
                </span>
                <span *ngIf="categoriaSeleccionada"
                      class="badge rounded-pill px-3 py-2"
                      style="background:#EFF6FF;color:var(--color-secundario);
                             font-size:0.8rem;">
                  {{ categoriaSeleccionada }} ✕
                </span>
                <span *ngFor="let m of marcasSeleccionadas"
                      class="badge rounded-pill px-3 py-2"
                      style="background:#EFF6FF;color:var(--color-secundario);
                             font-size:0.8rem;">
                  {{ m }} ✕
                </span>
              </div>

              <!-- Grid de productos -->
              <div class="row g-4">
                <div class="col-sm-6 col-lg-4 col-xl-3"
                     *ngFor="let p of filtrados">
                  <app-product-card [producto]="p"
                                    (agregado)="agregarAlCarrito($event)">
                  </app-product-card>
                </div>
              </div>

              <!-- Productos internacionales -->
              <div *ngIf="productosExternos.length > 0" class="mt-5">
                <div class="d-flex align-items-center gap-3 mb-4">
                  <hr class="flex-grow-1">
                  <h5 class="fw-bold mb-0 text-muted">
                    🌐 Productos Internacionales
                  </h5>
                  <hr class="flex-grow-1">
                </div>
                <div class="row g-3">
                  <div class="col-sm-6 col-lg-4 col-xl-3"
                       *ngFor="let p of productosExternos | slice:0:4">
                    <app-product-card [producto]="p"
                                      (agregado)="agregarAlCarrito($event)">
                    </app-product-card>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </main>

      </div>
    </div>

    <!-- Toast -->
    <div *ngIf="toastVisible"
         class="position-fixed bottom-0 end-0 m-4 p-3 rounded-3
                text-white fw-bold"
         style="background:#065F46;z-index:9999;min-width:240px;
                box-shadow:0 8px 24px rgba(0,0,0,0.2);">
      ✔ {{ toastMsg }}
    </div>
  `
})
export class ProductosComponent implements OnInit {
  todos:                Producto[] = [];
  filtrados:            Producto[] = [];
  productosExternos:    Producto[] = [];
  estado:               'cargando' | 'listo' | 'vacio' | 'error' = 'cargando';
  busqueda              = '';
  categoriaSeleccionada = '';
  marcasSeleccionadas:  string[] = [];
  precioMax             = 5000;
  categorias:           string[] = [];
  marcas:               string[] = [];
  toastVisible          = false;
  toastMsg              = '';

  constructor(
    private productoService: ProductoService,
    private carritoService:  CarritoService,
    private route:           ActivatedRoute
  ) {}

  get hayFiltrosActivos(): boolean {
    return !!(this.busqueda || this.categoriaSeleccionada ||
              this.marcasSeleccionadas.length || this.precioMax < 5000);
  }

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.estado = 'cargando';
    this.productoService.obtenerProductos().pipe(
      catchError(() => { this.estado = 'error'; return of([]); })
    ).subscribe(productos => {
      if (this.estado === 'error') return;
      this.todos      = productos;
      this.filtrados  = productos;
      this.categorias = [...new Set(productos.map(p => p.categoria))];
      this.marcas     = [...new Set(productos.map(p => p.marca))];
      this.estado     = productos.length > 0 ? 'listo' : 'vacio';

      this.route.queryParams.subscribe(params => {
        if (params['categoria']) {
          this.categoriaSeleccionada = params['categoria'];
          this.aplicarFiltros();
        }
      });

      this.productoService.obtenerProductosExternos().subscribe(ext => {
        this.productosExternos = ext;
      });
    });
  }

  onBusqueda(termino: string): void {
    this.busqueda = termino;
    this.aplicarFiltros();
  }

  onCategoriaChange(cat: string): void {
    this.categoriaSeleccionada = cat;
    this.aplicarFiltros();
  }

  toggleMarca(marca: string): void {
    const idx = this.marcasSeleccionadas.indexOf(marca);
    if (idx >= 0) this.marcasSeleccionadas.splice(idx, 1);
    else this.marcasSeleccionadas.push(marca);
    this.aplicarFiltros();
  }

  aplicarFiltros(): void {
    const resultado = this.productoService
      .filtrarProductos(this.todos, {
        categoria: this.categoriaSeleccionada || undefined,
        precioMax: this.precioMax
      })
      .filter(p => {
        const okBusqueda = !this.busqueda ||
          p.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
          p.marca.toLowerCase().includes(this.busqueda.toLowerCase());
        const okMarca = this.marcasSeleccionadas.length === 0 ||
          this.marcasSeleccionadas.includes(p.marca);
        return okBusqueda && okMarca;
      });

    this.filtrados = resultado;
    this.estado    = resultado.length > 0 ? 'listo' : 'vacio';
  }

  limpiarFiltros(): void {
    this.busqueda              = '';
    this.categoriaSeleccionada = '';
    this.marcasSeleccionadas   = [];
    this.precioMax             = 5000;
    this.filtrados             = this.todos;
    this.estado                = this.todos.length > 0 ? 'listo' : 'vacio';
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregar(producto);
    this.toastMsg     = '"' + producto.nombre + '" añadido al carrito';
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3000);
  }
}