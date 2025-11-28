import SectionAnime from "@/components/SectionAnime";
import { fetchData } from "@/lib/action";
import Link from "next/link";

export default async function Home() {
  const data = await fetchData();

  return (
    <div className="flex gap-4 overflow-auto scrollbar-hide h-screen">
      <div className="p-2 space-y-4 w-full mt-4">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-3xl">Anime</h1>
          <Link href={"/anime"}>Lihat</Link>
        </div>
        <SectionAnime data={data} />
      </div>
    </div>
  );
}
