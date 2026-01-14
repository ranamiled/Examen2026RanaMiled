import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetails implements OnInit {
  bookId = '';
  book: any = null;
  isLoading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Identifiant du livre manquant.';
      this.isLoading = false;
      return;
    }

    this.bookId = id;
    console.log('[BookDetails] Chargement du livre', this.bookId);

    this.bookService
      .getBookById(this.bookId)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data: any) => {
          console.log('[BookDetails] Détails reçus pour', this.bookId, data);
          this.book = data;
        },
        error: (err) => {
          console.error('[BookDetails] Erreur lors du chargement des détails', this.bookId, err);
          this.error = 'Erreur lors du chargement des détails du livre.';
        }
      });
  }
}

