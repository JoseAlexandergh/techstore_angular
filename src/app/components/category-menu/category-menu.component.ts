import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex flex-wrap gap-2">

      <button class="btn btn-sm"
              [ngStyle]="{
                background: seleccionada === '' ? 'var(--color-primario)' : '#e2e8f0',
                color:      seleccionada === '' ? 'white' : 'var(--color-texto)'
              }"
              (click)="seleccionar('')">
        Todas
      </button>

      <button *ngFor="let cat of categorias"
              class="btn btn-sm"
              [ngStyle]="{
                background: seleccionada === cat ? 'var(--color-primario)' : '#e2e8f0',
                color:      seleccionada === cat ? 'white' : 'var(--color-texto)'
              }"
              (click)="seleccionar(cat)">
        {{ cat }}
      </button>

    </div>
  `
})
export class CategoryMenuComponent implements OnChanges {
  @Input()  categorias:  string[] = [];
  @Input()  seleccionada: string  = '';
  @Output() categoriaChange = new EventEmitter<string>();

  ngOnChanges(): void {
    // Reacciona cuando el padre cambia las categorías o la seleccionada
  }

  seleccionar(cat: string): void {
    this.seleccionada = cat;
    this.categoriaChange.emit(cat);
  }
}