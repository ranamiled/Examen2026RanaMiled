import { Routes } from '@angular/router';
import { BookDetails } from './components/book-details/book-details';
import { Home } from './components/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'books/:id',
    component: BookDetails
  }
];
