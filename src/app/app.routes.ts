import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./pages/productos/productos.component')
        .then(m => m.ProductosComponent)
  },
  {
    path: 'producto/:id',
    loadComponent: () =>
      import('./pages/detalle-producto/detalle-producto.component')
        .then(m => m.DetalleProductoComponent)
  },
  {
    path: 'carrito',
    loadComponent: () =>
      import('./pages/carrito/carrito.component').then(m => m.CarritoComponent)
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout/checkout.component')
        .then(m => m.CheckoutComponent),
    canActivate: [authGuard]
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contacto/contacto.component')
        .then(m => m.ContactoComponent)
  },
  {
    path: 'historial',
    loadComponent: () =>
      import('./pages/historial/historial.component')
        .then(m => m.HistorialComponent)
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.component').then(m => m.AdminComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component')
        .then(m => m.NotFoundComponent)
  }
];