"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { CategoryTabs } from "@/components/category-tabs";
import { MenuCard } from "@/components/menu-card";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import {
  MenuCategory,
  categories,
  galleryImages,
  menuItems
} from "@/lib/menu-data";
import { site } from "@/lib/site";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const search = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const inCategory =
        activeCategory === "All" || item.category === activeCategory;
      const inSearch =
        !search ||
        item.name.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);
      return inCategory && inSearch;
    });
  }, [activeCategory, query]);

  const featured = menuItems.filter((item) => item.featured).slice(0, 6);
  const popular = menuItems.filter((item) => item.popular);

  return (
    <main className="marble min-h-screen">
      <SiteHeader />
      <section className="relative overflow-hidden px-4 pb-10 pt-8 sm:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="space-y-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-bagay-gold/30 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[.24em] text-bagay-wine shadow-luxury dark:border-white/10 dark:bg-white/10 dark:text-white">
              <Sparkles size={14} className="text-bagay-gold" /> All Prices Include VAT
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.28em] text-bagay-gold">
                Fine dining & café
              </p>
              <h1 className="mt-3 font-serif text-5xl font-semibold leading-[.95] text-bagay-ink dark:text-white sm:text-7xl">
                {site.name}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-bagay-ink/68 dark:text-white/68">
                An elegant digital menu for breakfast, artisan coffee, fresh
                juices, light plates, and signature desserts.
              </p>
            </div>
            <div className="relative max-w-xl">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-bagay-gold"
                size={20}
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search coffee, burger, juice..."
                className="h-14 w-full rounded-full border border-bagay-red/12 bg-white pl-12 pr-4 text-base font-medium shadow-luxury outline-none transition focus:border-bagay-gold dark:border-white/10 dark:bg-white/10 dark:text-white"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative min-h-[400px] overflow-hidden rounded-[4px] shadow-luxury"
          >
            <Image
              src="/menu/english-breakfast.png"
              alt="Bagay Hotel breakfast spread"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[.28em] text-bagay-gold">
                Curated for guests
              </p>
              <p className="mt-2 font-serif text-3xl font-semibold">
                Refined hospitality, every dish
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <CategoryTabs active={activeCategory} onChange={setActiveCategory} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionTitle
          eyebrow="Featured"
          title="Chef-picked signatures"
          copy="House favorites and elevated classics, presented with care."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionTitle eyebrow="Popular" title="Guest favorites" />
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {popular.map((item, index) => (
            <div key={item.id} className="w-[82vw] shrink-0 sm:w-[360px]">
              <MenuCard item={item} index={index} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12" id="menu">
        <SectionTitle
          eyebrow="Menu"
          title={activeCategory === "All" ? "Full menu" : activeCategory}
          copy={`${filteredItems.length} item${
            filteredItems.length === 1 ? "" : "s"
          } available. All prices include VAT.`}
        />
        {activeCategory === "All" && !query ? (
          <div className="space-y-14">
            {categories.map((category) => {
              const items = menuItems.filter((item) => item.category === category);
              return (
                <section key={category} id={category.toLowerCase().replace(/\s+/g, "-")}>
                  <div className="mb-5 flex items-center gap-4">
                    <h3 className="font-serif text-2xl font-semibold text-bagay-ink dark:text-white">
                      {category}
                    </h3>
                    <span className="h-px flex-1 bg-gradient-to-r from-bagay-gold/60 to-transparent" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, index) => (
                      <MenuCard key={item.id} item={item} index={index} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionTitle eyebrow="Gallery" title="Culinary highlights" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="relative aspect-square overflow-hidden rounded-[4px] shadow-luxury"
            >
              <Image src={image} alt="Bagay culinary gallery" fill className="object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-bagay-gold/20 px-4 py-12 text-center dark:border-white/10">
        <p className="font-serif text-2xl font-semibold text-bagay-ink dark:text-white">
          {site.name}
        </p>
        <p className="mt-2 text-sm text-bagay-ink/60 dark:text-white/55">
          All Prices Include VAT
        </p>
      </footer>
    </main>
  );
}
