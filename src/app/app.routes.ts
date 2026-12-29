import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Lesson } from './pages/lesson/lesson';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'leccion/:id', component: Lesson },
  { path: '**', redirectTo: '' }
];