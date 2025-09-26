import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MovieItem } from './movie-item/movie-item';
import { Movie } from '../../shared/services/movie';
import { Movie as IMovie } from './../../shared/types/movie';


@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, MovieItem],
  templateUrl: './movies.html',
  styleUrl: './movies.scss'
})

export class Movies implements OnInit {
  movies: IMovie[] = [];
  //como inyectar un servicio lo agregamos a un constructor

  constructor(private movieService: Movie) {
    //primero se construye
    //luego se inicializa


  }
  //vamos a crear un metodo, el cual no a retornar nada,
  ngOnInit(): void {
    //nos traemos la pelicuas a travs dle servicio
    this.movieService.getAllMovies().then((movies) => {
      this.movies = movies;

      
    }).catch(() => {});
  }

  handleMovieSlected(movie: IMovie) {
    //alert(title);
    //que puedo jacer para guardar algo que otra pagina siga llendo 
    //a local storage
    //localStorage.setItem('movie', title);
    this.movieService.setMovie(movie);

  }

}
