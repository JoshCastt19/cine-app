import { Movie, MovieDetail } from "../interfaces/movie.interface";
import { TMDBMovieDetail } from "../responses/movie-detail.response";
import { Result } from "../responses/movie.response";

const IMAGE_URL = 'https://image.tmdb.org/t/p';

export class MovieMapper {

    static fromTMDBResponseToMovie = (movie: Result): Movie => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: new Date(movie.release_date),
            rating: movie.vote_average,
            poster: movie.poster_path ? `${IMAGE_URL}/w500${movie.poster_path}` : '',
            backdrop: movie.backdrop_path ? `${IMAGE_URL}/w780${movie.backdrop_path}` : '',
        }
    }

    static fromTMDBDetailToMovieDetail = (movie: TMDBMovieDetail): MovieDetail => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: new Date(movie.release_date),
            rating: movie.vote_average,
            poster: movie.poster_path ? `${IMAGE_URL}/w500${movie.poster_path}` : '',
            backdrop: movie.backdrop_path ? `${IMAGE_URL}/w780${movie.backdrop_path}` : '',
            genres: movie.genres.map((g) => g.name),
            duration: movie.runtime ?? 0,
        }
    }
}
