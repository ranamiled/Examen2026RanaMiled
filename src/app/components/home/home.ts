import { Component } from '@angular/core';
import { SearchBar } from '../search-bar/search-bar';
import { BookList } from '../book-list/book-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SearchBar, BookList],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  searchTitle?: string;
  searchYear?: number;

  onSearch(event: { title?: string; year?: number }) {
    console.log('[Home] onSearch event =', event);
    this.searchTitle = event.title;
    this.searchYear = event.year;
  }
}

