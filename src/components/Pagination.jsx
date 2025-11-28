"use client";

import React from "react";

const Pagination = ({ page, lastPage, setPage }) => {
  const handleNextPage = () => {
    if (page < lastPage) {
      setPage((prevState) => prevState + 1);
      // Tambahkan delay kecil untuk memastikan render selesai
      setTimeout(() => {
        scrollTop();
      }, 100);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage((prevState) => prevState - 1);
      // Tambahkan delay kecil untuk memastikan render selesai
      setTimeout(() => {
        scrollTop();
      }, 100);
    }
  };

  const scrollTop = () => {
    // Coba beberapa method untuk kompatibilitas maksimal
    try {
      // Method 1: Modern browser
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      // Method 2: Fallback untuk browser lama
      window.scrollTo(0, 0);
    }

    // Method 3: Jika ada container scroll tertentu
    // Uncomment jika konten ada di dalam container dengan scroll
    // const container = document.querySelector('.your-container-class');
    // if (container) {
    //   container.scrollTop = 0;
    // }
  };

  return (
    <div className="w-full p-4 flex items-center justify-center gap-4 text-2xl">
      {page > 1 ? (
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous Page
        </button>
      ) : null}

      <p>
        Page <span className="font-bold">{page}</span> of{" "}
        <span className="font-bold">{lastPage}</span>
      </p>

      <button
        onClick={handleNextPage}
        disabled={page === lastPage}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Next Page
      </button>
    </div>
  );
};

export default Pagination;
