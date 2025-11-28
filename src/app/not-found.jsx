"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white px-4">
      <h1 className="text-7xl md:text-9xl font-bold tracking-wide text-zinc-700 mb-4">
        404
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-zinc-400 mb-6 text-center max-w-md">
        Sepertinya halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
      </p>

      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 bg-white text-zinc-900 px-4 py-2 rounded-lg hover:bg-zinc-200 transition"
      >
        <ArrowLeft size={18} />
        Kembali ke Beranda
      </button>
    </div>
  );
}
