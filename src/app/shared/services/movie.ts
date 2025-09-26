import { Injectable } from '@angular/core';
//como evitar conflcitos de nombres podemos ponerle un alias, el cual es un nombre alternativo para el mismo elemento
import { Movie as IMovie } from '../types/movie';

@Injectable({
  providedIn: 'root'
})
export class Movie {
  private movie: IMovie = { title: ''};
  //singular llamada a una api lo  mockear, datos inventados pero el procso funciona
  //vamos a moverlo a un servicio para transformalo a un arrreglo de cadenas
  //vamos a crear una interfaz e pelicula

  //cada pelicula e sun objeto q tiene un titulo
  private movies: IMovie[] = [
    { title: 'Shrek 1' },
    { title: 'Shrek 2' },
    { title: 'Shrek 3' },
  ];


  getMovie(): IMovie {
    return this.movie.title ? this.movie : JSON.parse(localStorage.getItem('movie') || '{}');
  }

  setMovie(movie: IMovie): void {
    this.movie = movie;
    localStorage.setItem('movie', JSON.stringify(movie));
  }

  getAllMovies(): Promise<IMovie[]> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.movies); //esta es la maenra en la simulammos la promesa
      }, 1000);
    })
  }
}