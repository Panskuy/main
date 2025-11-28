import Image from "next/image";
import Link from "next/link";
import RefreshButtons from "./RefreshButtons";

const RecommendationSection = ({ recommendations }) => {
  return (
    <section>
      <div className="w-full ">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Rekomendasi Anime</h2>
          {recommendations.length >= 9 && <RefreshButtons />}
        </div>

        {recommendations.length === 0 ? (
          <div className="text-center text-zinc-500 py-8 w-full">
            Tidak ada rekomendasi tersedia.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-[1600px]">
            {recommendations.map((item) => {
              const { entry, votes } = item;
              return (
                <Link
                  key={entry.mal_id}
                  href={`/anime/${entry.mal_id}`}
                  className="bg-zinc-900/5 hover:bg-zinc-800 transition-all duration-300 rounded-xl shadow-md p-4 flex gap-4 group"
                >
                  <Image
                    src={entry.images.webp.image_url}
                    alt={entry.title}
                    width={80}
                    height={110}
                    className="rounded-md object-cover shadow-sm w-40 h-auto"
                  />
                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <h3 className="text-base font-semibold text-black group-hover:text-white leading-tight line-clamp-2">
                        {entry.title}
                      </h3>
                      <p className="text-xs text-zinc-700 group-hover:text-white  mt-1">
                        {votes} votes
                      </p>
                    </div>
                    <span className="mt-3 text-sm text-blue-400 hover:underline">
                      Lihat Detail
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default RecommendationSection;
