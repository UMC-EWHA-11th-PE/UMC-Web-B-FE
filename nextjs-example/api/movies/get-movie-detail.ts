
import type { TmdbMovieDetail } from "./models";

type GetMovieDetailResponse = TmdbMovieDetail;

async function getMovieDetail(
  movieId: number,
): Promise<GetMovieDetailResponse> {
  const response = await fetch(`/api/tmdb/movies/${movieId}`);

  if (!response.ok) {
    throw new Error("영화 상세 정보를 불러오지 못했어요.");
  }

  return response.json();
}

export { getMovieDetail, type GetMovieDetailResponse };
