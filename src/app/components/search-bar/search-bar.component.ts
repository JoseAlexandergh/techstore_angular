import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="input-group">
      <input type="text"
             class="form-control"
             placeholder="🔍 Buscar productos..."
             [(ngModel)]="termino"
             (input)="onBuscar()"
             (keyup.enter)="onBuscar()">
      <button class="btn btn-primary-ts px-3" (click)="onBuscar()">
        Buscar
      </button>
      <button *ngIf="termino"
              class="btn btn-outline-secondary px-3"
              (click)="limpiar()">
        ✖
      </button>
    </div>
  `
})
export class SearchBarComponent {
  @Output() busqueda = new EventEmitter<string>();

  termino = '';

  onBuscar(): void {
    this.busqueda.emit(this.termino.trim());
  }

  limpiar(): void {
    this.termino = '';
    this.busqueda.emit('');
  }
}