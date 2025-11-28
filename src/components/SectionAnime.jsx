"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const SectionAnime = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 ">
      {data.data?.map((anime, index) => {
        return (
          <div
            key={index}
            className="shadow-lg border border-black/20 text-black p-4 rounded-lg hover:bg-black/5  transition-all"
          >
            <div className="b flex items-start gap-4  transition-all mb-4">
              <Image
                src={anime.images.webp.image_url}
                width={100}
                height={100}
                alt="anime image"
                loading="lazy"
                className="object-cover rounded-lg h-auto w-auto"
              />
              <div>
                <h1 className="font-bold text-2xl tracking-tight text-balance">
                  {anime.title}
                </h1>
                <h1 className="line-clamp-3 whitespace-pre-line mt-2">
                  {anime.synopsis}
                </h1>
              </div>
            </div>
            <div className="flex w-full items-center justify-end">
              <Link
                href={`/anime/${anime.mal_id}`}
                className="bg-black text-white px-4 py-1 rounded-lg"
              >
                Lihat
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SectionAnime;
