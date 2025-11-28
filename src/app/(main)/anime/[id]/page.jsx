import NewsAnime from "@/components/NewsAnime";
import RecommendationSection from "@/components/RecommendationSection";
import RefreshButtons from "@/components/RefreshButtons";
import {
  fetchDataById,
  fetchDataByIdNews,
  fetchDataByIdRecomendations,
} from "@/lib/action";
import Image from "next/image";
import React from "react";

const AnimeDetailPage = async ({ params }) => {
  const { id } = await params;
  const data = await fetchDataById(id);
  const recommendationsRaw = await fetchDataByIdRecomendations(id);
  // Pastikan recommendationsRaw adalah array
  const recommendationsArr = Array.isArray(recommendationsRaw)
    ? recommendationsRaw
    : recommendationsRaw?.data || [];

  const recommendations = [...recommendationsArr]
    .sort(() => Math.random() - 0.5)
    .slice(0, 9);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black bg-zinc-950">
        <p className="text-xl">Anime tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="h-screen relative overflow-auto scrollbar-hide space-y-20 pr-2 py-10">
      <div className="w-full  ">
        {/* DETAIL SECTION */}
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <Image
              src={data.images?.webp?.image_url || "/placeholder.jpg"}
              alt={data.title}
              width={300}
              height={450}
              className="rounded-lg shadow-lg object-cover h-auto w-auto"
            />
          </div>

          <div className="space-y-4 flex-1">
            <h1 className="text-3xl font-bold sticky top-0 bg-white">
              {data.title}
            </h1>
            <p className="text-sm text-zinc-800 italic">
              {data.title_japanese}
            </p>

            <div className="text-sm text-zinc-800 space-y-1">
              <p>
                <span className="font-semibold text-black">Episode:</span>{" "}
                {data.episodes || "?"}
              </p>
              <p>
                <span className="font-semibold text-black">Status:</span>{" "}
                {data.status}
              </p>
              <p>
                <span className="font-semibold text-black">Skor:</span>{" "}
                {data.score || "?"}
              </p>
              <p>
                <span className="font-semibold text-black">Tipe:</span>{" "}
                {data.type}
              </p>
              <p>
                <span className="font-semibold text-black">Tanggal Rilis:</span>{" "}
                {data.aired?.string}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mt-6 mb-2">Sinopsis</h2>
              <p className="text-sm text-zinc-800 text-justify leading-relaxed">
                {data.synopsis || "Tidak ada sinopsis."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col lg:flex-row items-start gap-4 ">
        <RecommendationSection
          recommendations={recommendations}
          recommendationsArr={recommendationsArr}
        />

        <NewsAnime id={id} />
      </div>
    </div>
  );
};

export default AnimeDetailPage;
