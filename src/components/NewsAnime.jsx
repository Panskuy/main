"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const NewsAnime = ({ id, animeTile }) => {
  const [imageErrors, setImageErrors] = useState({});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_JIKAN}/anime/${id}/news?page=${page}`
      );
      const newsData = await response.json();
      setData(newsData);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchNews();
    }
  }, [id, page]);

  const handleImageError = (newsId) => {
    setImageErrors((prev) => ({
      ...prev,
      [newsId]: true,
    }));
  };

  const handleNextPage = () => {
    if (data?.pagination?.has_next_page) {
      setPage((prev) => prev + 1);
      scrollToTop();
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
      scrollToTop();
    }
  };

  const scrollToTop = () => {
    const container = document.querySelector(".news-container");
    if (container) {
      container.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="news-container w-full lg:w-[800px] h-[652px] overflow-auto bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-lg shadow-lg relative [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="flex justify-between items-center sticky top-0 z-10 bg-zinc-900/90 backdrop-blur-md p-4 border-b border-zinc-700/50 text-white">
        <h1 className="font-bold text-2xl">Top News</h1>

        {data?.pagination?.has_next_page === true ? (
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handlePrevPage}
              disabled={page === 1}
              className="px-3 py-1 rounded-md bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm"
            >
              {"<"}
            </button>

            <div className="flex items-center gap-2 text-sm">
              <span>Page</span>
              <span className="font-bold bg-zinc-700 px-2 py-1 rounded">
                {page}
              </span>
              {data?.pagination?.last_visible_page && (
                <>
                  <span>of</span>
                  <span className="font-bold">
                    {data.pagination.last_visible_page}
                  </span>
                </>
              )}
            </div>

            <button
              onClick={handleNextPage}
              disabled={!data?.pagination?.has_next_page}
              className="px-3 py-1 rounded-md bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm"
            >
              {">"}
            </button>
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-96">
          <div className="text-white text-lg flex items-center gap-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            Loading...
          </div>
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 gap-4">
          {data?.data?.length > 0 ? (
            data.data.map((news) => {
              const placeholderUrl =
                "https://placehold.co/400x600/333333/ffffff/png?text=No+Image";
              const imageUrl = imageErrors[news.mal_id]
                ? placeholderUrl
                : news.images?.jpg?.image_url || placeholderUrl;

              return (
                <div
                  key={news.mal_id}
                  className="flex items-start justify-between gap-4 p-4 border-b border-zinc-700/30 hover:bg-zinc-800/50 transition-all duration-300 group"
                >
                  <Image
                    src={imageUrl}
                    width={400}
                    height={600}
                    alt="news image"
                    className="rounded-lg object-cover h-60 w-40 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105"
                    onError={() => handleImageError(news.mal_id)}
                  />
                  <div className="flex items-start justify-between w-full gap-4">
                    <div className="flex-1">
                      <Link
                        href={news.url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold capitalize rounded-lg w-fit hover:underline text-white group-hover:text-white/90 transition-colors duration-300 block mb-2"
                      >
                        {news.title.length > 300
                          ? news.title.slice(0, 300) + "..."
                          : news.title}
                      </Link>
                      <p className="text-zinc-400 text-sm group-hover:text-zinc-300 transition-colors duration-300">
                        Comments: {news.comments || 0}
                      </p>
                      {news.date && (
                        <p className="text-zinc-500 text-xs mt-1">
                          {new Date(news.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <Link
                      href={news.author_url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hover:underline bg-black/70 hover:bg-black p-2 rounded-lg text-white transition-all duration-300 shrink-0 text-sm"
                    >
                      {news.author_username}
                    </Link>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex items-center justify-center h-96 text-zinc-400">
              <p>No news available</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NewsAnime;
