import type { TmdbMovieListResponse } from "./models";

interface GetMoviesRequest {
  page?: number;
}

type GetMoviesResponse = TmdbMovieListResponse;

async function getMovies({
  page = 1,
}: GetMoviesRequest = {}): Promise<GetMoviesResponse> {
  const response = await fetch(`/api/tmdb/movies?page=${page}`);

  if (!response.ok) {
    throw new Error("영화 목록을 불러오지 못했어요.");
  }

  return response.json();
}

export { getMovies, type GetMoviesRequest, type GetMoviesResponse };