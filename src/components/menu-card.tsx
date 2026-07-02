"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { MenuItem } from "@/lib/menu-data";
import { formatPrice } from "@/lib/site";

export function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.025, 0.18) }}
      className="group overflow-hidden rounded-[4px] border border-bagay-gold/12 bg-white shadow-luxury transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[.055]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {item.featured ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-bagay-wine px-3 py-1 text-xs font-bold uppercase tracking-[.12em] text-white">
            <Star size={13} fill="currentColor" /> Featured
          </span>
        ) : null}
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-bagay-ink dark:text-white">
            {item.name}
          </h3>
          <p className="shrink-0 rounded-full border border-bagay-gold/25 bg-bagay-blush px-3 py-1 text-sm font-extrabold text-bagay-wine dark:border-white/10 dark:bg-white/10 dark:text-white">
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="text-sm leading-6 text-bagay-ink/65 dark:text-white/62">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
