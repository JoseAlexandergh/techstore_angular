import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/productos';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, RouterLink],
  template: `
    <div class="container py-5">

      <!-- Header -->
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 class="fw-bold mb-0" style="color:var(--color-primario);">
            🛠️ Panel de Administración
          </h2>
          <p class="text-muted small mb-0">Gestiona el inventario de TechStore</p>
        </div>
        <button class="btn btn-primary-ts px-4"
                (click)="mostrarFormulario = !mostrarFormulario">
          {{ mostrarFormulario ? '✖ Cancelar' : '+ Agregar Producto' }}
        </button>
      </div>

      <!-- Stats rápidas -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm p-3 text-center">
            <div class="fs-2 fw-bold" style="color:var(--color-primario);">
              {{ productos.length }}
            </div>
            <small class="text-muted">Total productos</small>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm p-3 text-center">
            <div class="fs-2 fw-bold text-success">
              {{ disponibles }}
            </div>
            <small class="text-muted">Disponibles</small>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm p-3 text-center">
            <div class="fs-2 fw-bold text-danger">
              {{ agotados }}
            </div>
            <small class="text-muted">Agotados</small>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm p-3 text-center">
            <div class="fs-2 fw-bold" style="color:var(--color-acento);">
              {{ productoMasCaro | currency:'USD':'symbol':'1.0-0' }}
            </div>
            <small class="text-muted">Precio más alto</small>
          </div>
        </div>
      </div>

      <!-- Formulario agregar/editar -->
      <div *ngIf="mostrarFormulario"
           class="card border-0 shadow-sm p-4 mb-4">
        <h5 class="fw-bold mb-3" style="color:var(--color-primario);">
          {{ modoEdicion ? '✏️ Editar producto' : '➕ Nuevo producto' }}
        </h5>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label fw-bold small">Nombre *</label>
            <input class="form-control" [(ngModel)]="form.nombre"
                   placeholder="Nombre del producto">
          </div>
          <div class="col-md-3">
            <label class="form-label fw-bold small">Precio *</label>
            <input class="form-control" type="number" [(ngModel)]="form.precio"
                   placeholder="0">
          </div>
          <div class="col-md-3">
            <label class="form-label fw-bold small">Stock *</label>
            <input class="form-control" type="number" [(ngModel)]="form.stock"
                   placeholder="0">
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold small">Categoría *</label>
            <select class="form-select" [(ngModel)]="form.categoria">
              <option value="">Selecciona...</option>
              <option *ngFor="let cat of categorias" [value]="cat">{{ cat }}</option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold small">Marca *</label>
            <input class="form-control" [(ngModel)]="form.marca"
                   placeholder="Marca">
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold small">Color</label>
            <input class="form-control" [(ngModel)]="form.color"
                   placeholder="negro / blanco / plata">
          </div>
          <div class="col-12">
            <label class="form-label fw-bold small">URL de imagen</label>
            <input class="form-control" [(ngModel)]="form.imagen"
                   placeholder="img/producto.jpg">
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold small">Descuento (%)</label>
            <input class="form-control" type="number" [(ngModel)]="form.descuento"
                   placeholder="0" min="0" max="100">
          </div>
          <div class="col-md-4 d-flex align-items-end">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="envio"
                     [(ngModel)]="form.envioGratis">
              <label class="form-check-label fw-bold small" for="envio">
                Envío gratis
              </label>
            </div>
          </div>
          <div class="col-md-4 d-flex align-items-end">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="destacado"
                     [(ngModel)]="form.destacado">
              <label class="form-check-label fw-bold small" for="destacado">
                Destacado (Top Ventas)
              </label>
            </div>
          </div>
        </div>

        <div class="mt-3 d-flex gap-2">
          <button class="btn btn-primary-ts px-4"
                  [disabled]="!form.nombre || !form.precio"
                  (click)="guardarProducto()">
            {{ modoEdicion ? 'Guardar cambios' : 'Agregar producto' }}
          </button>
          <button class="btn btn-outline-secondary"
                  (click)="cancelarEdicion()">
            Cancelar
          </button>
        </div>
      </div>

      <!-- Buscador -->
      <div class="mb-3">
        <input class="form-control" placeholder="🔍 Buscar producto..."
               [(ngModel)]="busqueda" (input)="filtrar()">
      </div>

      <!-- Tabla de productos -->
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead style="background:var(--color-primario);color:white;">
            <tr>
              <th>#</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of filtrados; let i = index">
              <td class="text-muted small">{{ p.id }}</td>
              <td>
                <div class="d-flex align-items-center gap-2">
                  <img [src]="p.imagen" [alt]="p.nombre"
                       width="40" height="35"
                       style="object-fit:contain;border-radius:4px;"
                       onerror="this.src='assets/img/placeholder.jpg'">
                  <div>
                    <div class="fw-bold small">{{ p.nombre }}</div>
                    <div class="text-muted" style="font-size:0.75rem;">
                      {{ p.marca }}
                    </div>
                  </div>
                </div>
              </td>
              <td>
                <span class="badge bg-secondary">{{ p.categoria }}</span>
              </td>
              <td>{{ p.precio | currency:'USD':'symbol':'1.0-0' }}</td>
              <td>
                <input type="number" class="form-control form-control-sm"
                       style="width:70px;"
                       [value]="p.stock"
                       (change)="actualizarStock(p.id, +$any($event.target).value)">
              </td>
              <td>
                <span [ngClass]="p.stock > 0 ? 'text-success' : 'text-danger'"
                      class="fw-bold small">
                  {{ p.stock > 0 ? '✔ Disponible' : '✖ Agotado' }}
                </span>
              </td>
              <td>
                <div class="d-flex gap-1">
                  <button class="btn btn-sm btn-outline-primary"
                          (click)="editarProducto(p)">✏️</button>
                  <button class="btn btn-sm btn-outline-danger"
                          (click)="eliminarProducto(p.id)">🗑️</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Toast -->
      <div *ngIf="toastVisible"
           class="position-fixed bottom-0 end-0 m-4 p-3 rounded text-white fw-bold"
           style="background:#065F46;z-index:9999;min-width:220px;">
        ✔ {{ toastMsg }}
      </div>
    </div>
  `
})
export class AdminComponent implements OnInit {
  productos: Producto[] = [];
  filtrados: Producto[] = [];
  busqueda  = '';
  toastVisible = false;
  toastMsg     = '';
  mostrarFormulario = false;
  modoEdicion       = false;
  idEditando        = 0;

  categorias = ['laptops','smartphones','perifericos','audio','gaming','muebles'];

  form = {
    nombre:      '',
    precio:      0,
    stock:       0,
    categoria:   '',
    marca:       '',
    color:       '',
    imagen:      '',
    descuento:   0,
    envioGratis: false,
    destacado:   false,
  };

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.productoService.obtenerProductos().subscribe(p => {
      this.productos = p;
      this.filtrados  = p;
    });
  }

  get disponibles(): number {
    return this.productos.filter(p => p.stock > 0).length;
  }

  get agotados(): number {
    return this.productos.filter(p => p.stock === 0).length;
  }

  get productoMasCaro(): number {
    return this.productos.length
      ? Math.max(...this.productos.map(p => p.precio))
      : 0;
  }

  filtrar(): void {
    const t = this.busqueda.toLowerCase();
    this.filtrados = this.productos.filter(p =>
      p.nombre.toLowerCase().includes(t) ||
      p.marca.toLowerCase().includes(t)  ||
      p.categoria.toLowerCase().includes(t)
    );
  }

  guardarProducto(): void {
    if (this.modoEdicion) {
      const idx = this.productos.findIndex(p => p.id === this.idEditando);
      if (idx >= 0) {
        this.productos[idx] = {
          ...this.productos[idx],
          ...this.form,
          precioOriginal: this.form.precio
        };
        this.toast('Producto actualizado correctamente');
      }
    } else {
      const nuevoId = Math.max(...this.productos.map(p => p.id)) + 1;
      const nuevo: Producto = {
        id:             nuevoId,
        sku:            'SKU-' + nuevoId,
        nombre:         this.form.nombre,
        precio:         this.form.precio,
        precioOriginal: this.form.precio,
        stock:          this.form.stock,
        categoria:      this.form.categoria,
        marca:          this.form.marca,
        color:          this.form.color,
        imagen:         this.form.imagen || 'assets/img/placeholder.jpg',
        descuento:      this.form.descuento,
        envioGratis:    this.form.envioGratis,
        destacado:      this.form.destacado,
        especificaciones: {}
      };
      this.productos.unshift(nuevo);
      this.toast('Producto agregado correctamente');
    }
    this.filtrados = [...this.productos];
    this.cancelarEdicion();
  }

  editarProducto(p: Producto): void {
    this.modoEdicion       = true;
    this.idEditando        = p.id;
    this.mostrarFormulario = true;
    this.form = {
      nombre:      p.nombre,
      precio:      p.precio,
      stock:       p.stock,
      categoria:   p.categoria,
      marca:       p.marca,
      color:       p.color,
      imagen:      p.imagen,
      descuento:   p.descuento,
      envioGratis: p.envioGratis,
      destacado:   p.destacado,
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminarProducto(id: number): void {
    this.productos = this.productos.filter(p => p.id !== id);
    this.filtrados  = [...this.productos];
    this.toast('Producto eliminado');
  }

  actualizarStock(id: number, nuevoStock: number): void {
    const idx = this.productos.findIndex(p => p.id === id);
    if (idx >= 0) {
      this.productos[idx] = { ...this.productos[idx], stock: nuevoStock };
      this.filtrados = [...this.productos];
      this.toast('Stock actualizado');
    }
  }

  cancelarEdicion(): void {
    this.mostrarFormulario = false;
    this.modoEdicion       = false;
    this.idEditando        = 0;
    this.form = {
      nombre:'', precio:0, stock:0, categoria:'',
      marca:'', color:'', imagen:'', descuento:0,
      envioGratis:false, destacado:false
    };
  }

  private toast(msg: string): void {
    this.toastMsg     = msg;
    this.toastVisible = true;
    setTimeout(() => this.toastVisible = false, 3000);
  }
}