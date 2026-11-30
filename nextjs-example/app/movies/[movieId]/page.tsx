import { Suspense } from "react";
import MovieDetailRouteClient from "../../components/movie-detail-route-client";

export default function MovieDetailPage() {
  return (
    <Suspense fallback={<p>영화 정보를 불러오는 중이에요...</p>}>
      <MovieDetailRouteClient />
    </Suspense>
  );
}