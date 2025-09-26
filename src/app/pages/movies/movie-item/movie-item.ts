import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Movie } from '../../../shared/types/movie';

@Component({
  selector: 'app-movie-item',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './movie-item.html',
  styleUrl: './movie-item.scss'
})
export class MovieItem {
  @Input() movie: Movie = { title: ''};

  
  //evento                               inicializamos
  @Output() onSelected: EventEmitter<Movie> = new EventEmitter(); //mandarle datos al padre en forma de evento

  selectMovie() {
    this.onSelected.emit(this.movie);
  }
}
