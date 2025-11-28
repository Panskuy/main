"use client";

import { CircleUserRound, X } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

const CurrentUserButton = () => {
  const [open, setOpen] = useState(false);
  const popupRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e) {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setOpen((v) => !v)}
        className="group relative flex items-center justify-center rounded-full p-2 bg-zinc-900 hover:bg-blue-600 transition-colors duration-200 shadow-md focus:outline-none"
        aria-label="User menu"
      >
        <CircleUserRound
          size={28}
          className="text-white group-hover:scale-110 transition-transform duration-200"
        />
      </button>

      {open && (
        <div
          ref={popupRef}
          className="fixed bottom-6 left-16 z-50 min-w-[220px] bg-zinc-900 text-white shadow-2xl rounded-xl p-5 animate-fade-in flex flex-col gap-2 border border-zinc-700"
          style={{ animation: "fadeInUp .25s" }}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 text-zinc-400 hover:text-white transition"
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
          <h1 className="text-lg font-bold mb-2">User Content</h1>
          <div>
            <h1 className="text-gray-200">
              Nama :{" "}
              <span className="font-semibold ">Pandega Rineksa Ndaru</span>
            </h1>
            <h1 className="text-gray-200">
              Nama :{" "}
              <span className="font-semibold ">Pandega Rineksa Ndaru</span>
            </h1>
            <h1 className="text-gray-200">
              Nama :{" "}
              <span className="font-semibold ">Pandega Rineksa Ndaru</span>
            </h1>
            <h1 className="text-gray-200">
              Nama :{" "}
              <span className="font-semibold ">Pandega Rineksa Ndaru</span>
            </h1>
            <h1 className="text-gray-200">
              Nama :{" "}
              <span className="font-semibold ">Pandega Rineksa Ndaru</span>
            </h1>
          </div>
        </div>
      )}

      {/* Animasi fadeInUp */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeInUp 0.25s;
        }
      `}</style>
    </>
  );
};

export default CurrentUserButton;
