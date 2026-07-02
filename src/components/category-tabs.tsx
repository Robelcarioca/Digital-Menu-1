"use client";

import { MenuCategory, categories } from "@/lib/menu-data";

export function CategoryTabs({
  active,
  onChange
}: {
  active: MenuCategory | "All";
  onChange: (category: MenuCategory | "All") => void;
}) {
  return (
    <div className="sticky top-[73px] z-40 border-y border-bagay-gold/15 bg-white/92 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#151011]/92">
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 no-scrollbar">
        {(["All", ...categories] as const).map((category) => (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[.08em] transition ${
              active === category
                ? "bg-bagay-wine text-white shadow-luxury"
                : "border border-bagay-gold/20 bg-white text-bagay-wine hover:border-bagay-gold/40 dark:border-white/10 dark:bg-white/10 dark:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
