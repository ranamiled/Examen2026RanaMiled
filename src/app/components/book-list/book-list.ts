import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book.service';  // ← chemin relatif correct
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-list.html',     // ← important : .html et NON .component.html
  styleUrl: './book-list.css'          // ← important : .css et NON .component.css
})
export class BookList implements OnInit, OnChanges {

  @Input() title?: string;
  @Input() year?: number;

  booksList: any[] = [];
  isLoading = false;
  error: string | null = null;

  constructor(
    private bookService: BookService,
    private router: Router
  ) { }

  ngOnInit(): void {
    console.log('[BookList] ngOnInit');
    this.loadInitialBooks();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['title'] || changes['year']) {
      console.log('[BookList] ngOnChanges title=', this.title, 'year=', this.year);
      this.searchBooks();
    }
  }

  private loadInitialBooks(): void {
    console.log('[BookList] loadInitialBooks() appelé');
    this.isLoading = true;
    this.error = null;

    // Conformité stricte avec l'énoncé : getBooksList() qui renvoie data.works
    this.bookService.getBooksList().subscribe({
      next: (data: any) => {
        console.log('[BookList] Réponse reçue pour getBooksList()', data);
        this.booksList = data.works || [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur chargement livres :', err);
        this.error = 'Impossible de charger les livres. Vérifiez votre connexion.';
        this.isLoading = false;
      }
    });

    // Garde-fou : si au bout de 10s rien n'a changé, on débloque l'UI
    setTimeout(() => {
      if (this.isLoading) {
        console.warn('[BookList] Timeout local : aucune réponse après 10s');
        this.isLoading = false;
        if (!this.error) {
          this.error = 'Le chargement des livres est trop long ou bloqué.';
        }
      }
    }, 10000);
  }

  private searchBooks(): void {
    const title = this.title?.trim();
    const year = this.year;

    console.log('[BookList] searchBooks() called with title=', title, 'year=', year);

    if (!title && !year) {
      this.loadInitialBooks();
      return;
    }

    this.isLoading = true;
    this.error = null;

    if (title && !year) {
      this.bookService.searchByTitle(title).subscribe({
        next: (data: any) => {
          let docs = data.docs || [];
          console.log('[BookList] searchByTitle brut docs.length =', docs.length);

          // Ne garder que les titres qui commencent par le texte saisi
          const lower = title.toLowerCase();
          docs = docs.filter((d: any) =>
            (d.title || '').toLowerCase().startsWith(lower)
          );

          this.booksList = docs.map((d: any) => ({
            key: d.key,
            title: d.title,
            cover_id: d.cover_i,
            first_publish_year: d.first_publish_year
          }));
          console.log('[BookList] searchByTitle filtré docs.length =', docs.length);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur recherche par titre :', err);
          this.error = 'Erreur lors de la recherche par titre.';
          this.isLoading = false;
        }
      });
      return;
    }

    if (!title && year) {
      this.bookService.searchByFirstPublishYear(year).subscribe({
        next: (data: any) => {
          // Filtrer strictement sur l'année demandée
          const docs = (data.docs || []).filter(
            (d: any) => d.first_publish_year === year
          );
          console.log('[BookList] searchByYear docs.length =', docs.length);

          this.booksList = docs.map((d: any) => ({
            key: d.key,
            title: d.title,
            cover_id: d.cover_i,
            first_publish_year: d.first_publish_year
          }));
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur recherche par année :', err);
          this.error = 'Erreur lors de la recherche par année.';
          this.isLoading = false;
        }
      });
      return;
    }

    // Les deux critères : on cherche par titre puis on filtre localement par année
    this.bookService.searchByTitle(title!).subscribe({
      next: (data: any) => {
        const lower = title!.toLowerCase();
        const docs = (data.docs || []).filter(
          (d: any) =>
            d.first_publish_year === year &&
            (d.title || '').toLowerCase().startsWith(lower)
        );

        this.booksList = docs.map((d: any) => ({
          key: d.key,
          title: d.title,
          cover_id: d.cover_i,
          first_publish_year: d.first_publish_year
        }));
        console.log('[BookList] searchByTitle+Year docs.length =', docs.length);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur recherche par titre + année :', err);
        this.error = 'Erreur lors de la recherche.';
        this.isLoading = false;
      }
    });
  }

  getCoverUrl(cover_id?: number): string {
    if (!cover_id) {
      return 'https://via.placeholder.com/180x260?text=Pas+de+couverture';
    }
    return `https://covers.openlibrary.org/b/id/${cover_id}-M.jpg`;
  }

  getBookId(book: any): string {
    const key: string = book.key || '';
    const parts = key.split('/');
    return parts[parts.length - 1] || key;
  }

  openDetails(book: any): void {
    const id = this.getBookId(book);
    if (id) {
      this.router.navigate(['/books', id]);
    }
  }
}
