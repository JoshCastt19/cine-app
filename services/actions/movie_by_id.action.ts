import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";
import { TMDBMovieDetail } from "@/infrastructure/responses/movie-detail.response";
import { movieApi } from "../api/movie-api";

export const movieByIdAction = async (id: number | string) => {
    try {
        const { data } = await movieApi.get<TMDBMovieDetail>(`/${id}`);
        return MovieMapper.fromTMDBDetailToMovieDetail(data);
    } catch (error) {
        console.log(error);
        throw "No se pudo cargar la película.";
    }
}
