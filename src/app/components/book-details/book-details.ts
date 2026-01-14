import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails implements OnInit {
  bookId = '';
  book: any = null;
  isLoading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Identifiant du livre manquant.';
      this.isLoading = false;
      return;
    }

    this.bookId = id;

    this.bookService.getBookById(this.bookId).subscribe({
      next: (data: any) => {
        console.log('Détails du livre chargés pour', this.bookId, data);
        this.book = data;
        this.isLoading = false;
      },
      error: () => {
        console.error('Erreur lors du chargement des détails du livre', this.bookId);
        this.error = 'Erreur lors du chargement des détails du livre.';
        this.isLoading = false;
      }
    });
  }
}

