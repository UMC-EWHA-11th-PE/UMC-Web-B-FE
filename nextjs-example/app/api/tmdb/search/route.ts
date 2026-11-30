
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") ?? "";
  const page = searchParams.get("page") ?? "1";

  const baseUrl = process.env.TMDB_API_BASE_URL;
  const accessToken = process.env.TMDB_ACCESS_TOKEN;

  if (!baseUrl || !accessToken) {
    return NextResponse.json(
      { message: "TMDB 환경 변수가 필요해요." },
      { status: 500 },
    );
  }

  const params = new URLSearchParams({
    query,
    language: "ko-KR",
    include_adult: "false",
    page,
  });

  const response = await fetch(
    `${baseUrl}/search/movie?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!response.ok) {
    return NextResponse.json(
      { message: "영화 검색에 실패했어요." },
      { status: response.status },
    );
  }

  const data = await response.json();

  return NextResponse.json(data);
}
