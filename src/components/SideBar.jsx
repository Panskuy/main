"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Home, Film, Star, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CurrentUserButton from "./CurrentUserButton";

const navLinks = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Anime", href: "/anime", icon: Film },
  { label: "Favorit", href: "/favorit", icon: Star },
];

const SideBar = () => {
  const [open, setOpen] = useState(true);

  // Buka sidebar secara default di desktop, collapsible di mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(true);
      } else {
        setOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const pathname = usePathname();

  return (
    <div className="flex">
      <aside
        className={`sticky top-0 min-h-screen transition-all duration-500 bg-zinc-900 text-white shadow-lg flex flex-col justify-between ${
          open ? "w-60" : "w-16"
        }`}
      >
        <div>
          <div className="flex items-center justify-center gap-4 px-4 py-4 border-b border-zinc-700">
            {open && <span className="text-lg font-semibold">Nyoba aja</span>}

            <button
              onClick={() => setOpen(!open)}
              className="text-zinc-400 hover:text-white transition md:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          {/* Navigation */}
          <nav className="mt-4 px-2 flex flex-col gap-1">
            {navLinks.map(({ label, href, icon: Icon }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  } ${open ? "justify-start" : "justify-center"}`}
                >
                  <Icon size={18} />
                  {open && <span>{label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div
          className={`p-4 mb-2 text-sm text-zinc-400 w-full flex items-center ${
            open ? "justify-start" : "justify-center"
          }`}
        >
          <CurrentUserButton />
        </div>
      </aside>
    </div>
  );
};

export default SideBar;
