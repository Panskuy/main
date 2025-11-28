"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

const RefreshButtons = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleRefresh() {
    setLoading(true);
    // Tunggu sedikit agar animasi terlihat, lalu refresh
    await new Promise((r) => setTimeout(r, 400));
    router.refresh();
    setLoading(false);
  }
  return (
    <button
      onClick={handleRefresh}
      className={`bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg px-4 py-2 flex items-center gap-2 transition-all duration-200 ${
        loading ? "opacity-70 cursor-not-allowed" : ""
      }`}
      disabled={loading}
    >
      {loading && (
        <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}
      Refresh
    </button>
  );
};

export default RefreshButtons;
