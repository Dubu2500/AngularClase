import { Routes } from '@angular/router';
import { Movies } from './pages/movies/movies';
import { MovieDetails } from './pages/movies/movie-details/movie-details';
import { NotFound } from './pages/not-found/not-found';
import { MovieItem } from './pages/movies/movie-item/movie-item';

export const routes: Routes = [
    {path: '', redirectTo: 'movies', pathMatch: 'full'},
    {path: 'movies', component: Movies},
    { path: 'movie-items', component: MovieItem},
    {path: 'movie-details', component: MovieDetails},
    {path: '**', component : NotFound},
];

