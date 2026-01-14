import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private readonly baseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<any> {
    return this.http.get(`${this.baseUrl}/subjects/computers.json`);
  }

  // Alias demandé explicitement dans l'énoncé
  getBooksList(): Observable<any> {
    return this.getBooks();
  }

  getBookById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/works/${id}.json`);
  }

  search(title?: string, year?: number): Observable<any> {
    const params: Record<string, string> = {};
    if (title) {
      params['title'] = title;
    }
    if (year != null) {
      params['first_publish_year'] = year.toString();
    }

    return this.http.get(`${this.baseUrl}/search.json`, { params });
  }
}
