
"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";

export default function Header() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">
          <img src="/icons/movie-icons/movie.svg" alt="UMCine" />
          <span>UMCine</span>
        </Link>

        <nav className="nav">
          <Link href="/">영화</Link>
          <Link href="/search">검색</Link>
          <Link href="/my">내 정보</Link>
        </nav>

        <div className="header-actions">
          <Link href="/search" className="search-button">
            <img src="/icons/movie-icons/search.svg" alt="검색" />
          </Link>

          {!accessToken ? (
            <Link href="/login" className="login-button">
              로그인
            </Link>
          ) : (
            <Link href="/my" className="login-button">
              마이페이지
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
