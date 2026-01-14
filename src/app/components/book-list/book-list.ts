import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { RouterModule } from '@angular/router';

import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookList implements OnInit, OnChanges {
  @Input() title?: string;
  @Input() year?: number;
  booksList: any[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(
    private bookService: BookService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['title'] || changes['year']) {
      this.loadBooks();
    }
  }

  private loadBooks(): void {
    console.log('[BookList] loadBooks called with', {
      title: this.title,
      year: this.year
    });
    this.isLoading = true;
    this.error = null;

    const source$ = (this.title || this.year != null)
      ? this.bookService.search(this.title, this.year)
      : this.bookService.getBooksList();

    source$
      .subscribe({
        next: (data: any) => {
          console.log('[BookList] API réponse brute', data);

          // Deux formats possibles :
          // - /subjects/computers.json -> { works: [...] }
          // - /search.json -> { docs: [...] }
          const rawItems = Array.isArray(data?.docs)
            ? data.docs
            : (data?.works ?? []);

          // Normalisation pour que le template puisse rester simple
          this.booksList = rawItems.map((item: any) => ({
            title: item.title,
            first_publish_year: item.first_publish_year,
            edition_count: item.edition_count,
            cover_id: item.cover_id ?? item.cover_i,
            key: item.key
          }));
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error('[BookList] Erreur API', err);
          this.error = 'Erreur lors du chargement des livres.';
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      });
  }

  getCoverUrl(coverId: number | undefined): string {
    if (!coverId) {
      return 'https://via.placeholder.com/150x220?text=No+Cover';
    }
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }

  getBookId(book: any): string {
    // book.key est généralement de la forme "/works/OL123456W"
    // On extrait juste l'ID (OL123456W)
    if (book.key) {
      return book.key.split('/').pop() || book.key;
    }
    // Fallback: utiliser l'index si pas de key
    return book.title || 'unknown';
  }
}

