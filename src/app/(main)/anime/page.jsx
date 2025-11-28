"use client";

import Pagination from "@/components/Pagination";
import SectionAnime from "@/components/SectionAnime";
import { fetchData, fetchDataByQuery } from "@/lib/action";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [anime, setAnime] = useState([]);
  const [page, setPage] = useState(1);

  const fetchAnime = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_JIKAN}/top/anime?page=${page}`
    );

    const data = await response.json();
    setAnime(data);
  };

  useEffect(() => {
    fetchAnime();
  }, [page]);

  return (
    <div className="flex gap-4 overflow-auto scrollbar-hide   h-screen">
      <div className="p-2 space-y-4">
        <div className="flex justify-center items-center">
          <h1 className="font-bold text-3xl">Anime</h1>
        </div>
        <SectionAnime data={anime} />
        <Pagination
          page={page}
          lastPage={anime.pagination?.last_visible_page}
          setPage={setPage}
        />
      </div>
    </div>
  );
}
