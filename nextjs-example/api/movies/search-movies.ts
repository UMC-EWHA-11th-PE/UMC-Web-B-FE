
import type { TmdbMovieListResponse } from "./models";

interface SearchMoviesRequest {
  query: string;
  page?: number;
}

type SearchMoviesResponse = TmdbMovieListResponse;

async function searchMovies({
  query,
  page = 1,
}: SearchMoviesRequest): Promise<SearchMoviesResponse> {
  const params = new URLSearchParams({
    query,
    page: String(page),
  });

  const response = await fetch(`/api/tmdb/search?${params.toString()}`);

  if (!response.ok) {
    throw new Error("영화 검색에 실패했어요.");
  }

  return response.json();
}

export {
  searchMovies,
  type SearchMoviesRequest,
  type SearchMoviesResponse,
};
