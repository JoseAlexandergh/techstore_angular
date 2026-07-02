import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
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
    CommonModule,
    FormsModule,
    ProductCardComponent,
    SearchBarComponent,
    CategoryMenuComponent
  ],
  template: `
    <div class="container-fluid">
      <div class="row">

        <!-- Sidebar filtros -->
        <aside class="col-md-3 col-lg-2 py-4 border-end bg-white">
          <h5 class="fw-bold mb-3" style="color:var(--color-primario);">Filtros</h5>

          <div class="mb-3">
            <label class="form-label small fw-bold">Búsqueda</label>
            <app-search-bar (busqueda)="onBusqueda($event)"></app-search-bar>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-bold">Categoría</label>
            <app-category-menu
              [categorias]="categorias"
              [seleccionada]="categoriaSeleccionada"
              (categoriaChange)="onCategoriaChange($event)">
            </app-category-menu>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-bold">Marca</label>
            <div *ngFor="let marca of marcas">
              <div class="form-check">
                <input class="form-check-input" type="checkbox"
                       [value]="marca"
                       (change)="toggleMarca(marca)"
                       [checked]="marcasSeleccionadas.includes(marca)">
                <label class="form-check-label small">{{ marca }}</label>
              </div>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label small fw-bold">
              Precio máximo:
              {{ precioMax | currency:'USD':'symbol':'1.0-0' }}
            </label>
            <input type="range" class="form-range"
                   min="0" max="5000" step="50"
                   [(ngModel)]="precioMax"
                   (input)="aplicarFiltros()">
          </div>

          <button class="btn btn-sm w-100 btn-primary-ts"
                  (click)="limpiarFiltros()">
            Limpiar filtros
          </button>
        </aside>

        <!-- Resultados -->
        <main class="col-md-9 col-lg-10 py-4">
          <h4 class="fw-bold mb-4" style="color:var(--color-primario);">
            Resultados ({{ filtrados.length }})
          </h4>

          <!-- ngSwitch para estados de carga -->
          <div [ngSwitch]="estado">

            <div *ngSwitchCase="'cargando'" class="text-center py-5">
              <div class="spinner-border"
                   style="color:var(--color-secundario);"></div>
              <p class="text-muted mt-2">Cargando productos...</p>
            </div>

            <div *ngSwitchCase="'error'" class="text-center py-5">
              <div style="font-size:3rem;">⚠️</div>
              <h5 class="text-danger mt-2">Error al cargar productos</h5>
              <button class="btn btn-primary-ts btn-sm mt-2"
                      (click)="cargar()">
                Reintentar
              </button>
            </div>

            <div *ngSwitchCase="'vacio'" class="text-center py-5 text-muted">
              <div style="font-size:3rem;">🔍</div>
              <p class="mt-2">No hay productos con esos criterios.</p>
              <button class="btn btn-sm btn-primary-ts"
                      (click)="limpiarFiltros()">
                Ver todos
              </button>
            </div>

            <div *ngSwitchCase="'listo'">

              <!-- Productos locales (TechStore) -->
              <div class="row g-4">
                <div class="col-sm-6 col-lg-4 col-xl-3"
                     *ngFor="let p of filtrados">
                  <app-product-card
                    [producto]="p"
                    (agregado)="agregarAlCarrito($event)">
                  </app-product-card>
                </div>
              </div>

              <!-- Productos de API externa (Fake Store API) -->
              <div *ngIf="productosExternos.length > 0" class="mt-5">
                <hr>
                <h5 class="fw-bold mb-3" style="color:var(--color-primario);">
                  🌐 Productos Internacionales
                </h5>
                <div class="row g-3">
                  <div class="col-sm-6 col-lg-4 col-xl-3"
                       *ngFor="let p of productosExternos | slice:0:4">
                    <app-product-card
                      [producto]="p"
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
         class="position-fixed bottom-0 end-0 m-4 p-3 rounded text-white fw-bold"
         style="background:#065F46;z-index:9999;min-width:220px;">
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

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
  this.estado = 'cargando';

  this.productoService.obtenerProductos().pipe(
    catchError(() => {
      this.estado = 'error';
      return of([]);
    })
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

    this.productoService.obtenerProductosExternos().subscribe(externos => {
      this.productosExternos = externos;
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
    const resultado = this.productoService.filtrarProductos(this.todos, {
      categoria: this.categoriaSeleccionada || undefined,
      precioMax: this.precioMax
    }).filter(p => {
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
    this.toastMsg     = '"' + producto.nombre + '" añadido';
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3000);
  }
}