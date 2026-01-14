import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private readonly baseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) {}

  /**
   * Liste de tous les livres d'informatique
   * Endpoint demandé dans l'énoncé
   * getBooks() : nom logique
   * getBooksList() : alias pour coller exactement au sujet d'examen
   */
  getBooks(): Observable<any> {
    return this.http.get(`${this.baseUrl}/subjects/computers.json`, {
      params: {
        limit:  '30',           // on limite pour que ce soit plus rapide
        offset: '0'
      }
    }).pipe(
      timeout(7000),            // si l'API ne répond pas en 7s, on arrête
      catchError((err) => {
        console.error('Erreur HTTP getBooks :', err);
        return throwError(() => err);
      })
    );
  }

  /**
   * Alias explicitement nommé comme dans l'énoncé :
   * this.bookService.getBooksList().subscribe((data)=>{ this.booksList=data.works; })
   */
  getBooksList(): Observable<any> {
    return this.getBooks();
  }

  /**
   * Récupère les détails d'un livre par son identifiant
   * (ex: OL17365W)
   */
  getBookById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/works/${id}.json`);
  }

  /**
   * Recherche par titre (demande explicite de l'énoncé)
   */
  searchByTitle(title: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search.json`, {
      params: {
        title,
        limit: '30'
      }
    }).pipe(
      timeout(7000),
      catchError((err) => {
        console.error('Erreur HTTP searchByTitle :', err);
        return throwError(() => err);
      })
    );
  }

  /**
   * Recherche par année de première édition
   */
  searchByFirstPublishYear(year: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/search.json`, {
      params: {
        first_publish_year: year.toString(),
        limit: '30'
      }
    }).pipe(
      timeout(7000),
      catchError((err) => {
        console.error('Erreur HTTP searchByFirstPublishYear :', err);
        return throwError(() => err);
      })
    );
  }
}
