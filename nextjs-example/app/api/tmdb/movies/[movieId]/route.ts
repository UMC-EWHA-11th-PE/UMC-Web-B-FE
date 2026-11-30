import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") ?? "1";

  const baseUrl = process.env.TMDB_API_BASE_URL;
  const accessToken = process.env.TMDB_ACCESS_TOKEN;

  if (!baseUrl || !accessToken) {
    return NextResponse.json(
      { message: "TMDB 환경 변수가 필요해요." },
      { status: 500 },
    );
  }

  const response = await fetch(
    `${baseUrl}/movie/popular?language=ko-KR&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!response.ok) {
    return NextResponse.json(
      { message: "영화 목록을 불러오지 못했어요." },
      { status: response.status },
    );
  }

  console.log("TMDB 상세 응답:", await response.clone().json());
  return NextResponse.json(await response.json());
}