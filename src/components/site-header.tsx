"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("bagay-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enabled = stored ? stored === "dark" : prefersDark;
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("bagay-theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-bagay-gold/15 bg-white/92 backdrop-blur-xl dark:border-white/10 dark:bg-[#151011]/92">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[.18em] text-bagay-ink/75 dark:text-white/75 sm:flex">
          <Link href="/" className="transition hover:text-bagay-red dark:hover:text-white">
            Menu
          </Link>
          <Link href="/about" className="transition hover:text-bagay-red dark:hover:text-white">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            className="grid h-11 w-11 place-items-center rounded-full bg-bagay-red text-white shadow-luxury"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
