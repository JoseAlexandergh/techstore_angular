import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Usuario {
  nombre: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usuarioSubject = new BehaviorSubject<Usuario | null>(this.cargarUsuario());

  usuario$ = this.usuarioSubject.asObservable();

  private cargarUsuario(): Usuario | null {
    try {
      const data = localStorage.getItem('techstore_usuario');
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  }

  get estaLogueado(): boolean {
    return this.usuarioSubject.value !== null;
  }

  get usuarioActual(): Usuario | null {
    return this.usuarioSubject.value;
  }

  login(nombre: string, email: string): void {
    const usuario: Usuario = { nombre, email };
    localStorage.setItem('techstore_usuario', JSON.stringify(usuario));
    localStorage.setItem('techstore_token', 'token-simulado-' + Date.now());
    this.usuarioSubject.next(usuario);
  }

  logout(): void {
    localStorage.removeItem('techstore_usuario');
    localStorage.removeItem('techstore_token');
    this.usuarioSubject.next(null);
  }
}