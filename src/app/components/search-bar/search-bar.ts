import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="search-bar">
      <input
        type="text"
        placeholder="Titre du livre..."
        [(ngModel)]="title"
        (ngModelChange)="emitSearch()"
        (keyup.enter)="emitSearch()"
      />

      <input
        type="number"
        placeholder="Année 1ʳᵉ éd."
        [(ngModel)]="year"
        (ngModelChange)="emitSearch()"
        (keyup.enter)="emitSearch()"
      />

      <button (click)="emitSearch()">Rechercher</button>
    </div>
  `,
  styles: [`
    .search-bar {
      display: flex;
      gap: 12px;
      padding: 16px;
      max-width: 900px;
      margin: 0 auto;
    }
    input, button {
      padding: 10px;
      font-size: 16px;
    }
    button {
      background: #1976d2;
      color: white;
      border: none;
      cursor: pointer;
    }
  `]
})
export class SearchBar {

  title = '';
  year: number | null = null;

  // On émet un événement vers le parent
  @Output() search = new EventEmitter<{ title?: string; year?: number }>();

  emitSearch() {
    // Log pour vérifier que la barre de recherche émet bien
    console.log('[SearchBar] emitSearch', { title: this.title, year: this.year });

    this.search.emit({
      title: this.title.trim() || undefined,
      year: this.year ?? undefined
    });

  }
}
