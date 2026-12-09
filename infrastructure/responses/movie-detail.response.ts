export interface TMDBMovieDetail {
    id: number;
    title: string;
    overview: string;
    release_date: string;
    vote_average: number;
    poster_path: string | null;
    backdrop_path: string | null;
    runtime: number | null;
    genres: Genre[];
}

export interface Genre {
    id: number;
    name: string;
}
