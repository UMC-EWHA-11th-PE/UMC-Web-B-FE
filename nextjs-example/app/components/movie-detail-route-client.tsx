"use client";

import { useParams } from "next/navigation";
import { MovieDetailClient } from "./movie-detail-client";

export default function MovieDetailRouteClient() {
  const params = useParams<{ movieId: string }>();

  return <MovieDetailClient movieId={Number(params.movieId)} />;
}