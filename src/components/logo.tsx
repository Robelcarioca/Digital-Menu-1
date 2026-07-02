import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Bagay menu home">
      <span className="grid h-12 w-12 place-items-center rounded-full border border-bagay-gold/35 bg-bagay-wine text-xl font-bold text-white shadow-luxury">
        B
      </span>
      <span className="leading-tight">
        <span className="block font-serif text-2xl font-semibold text-bagay-ink dark:text-white">
          Bagay
        </span>
        <span className="block text-[11px] font-semibold uppercase tracking-[.22em] text-bagay-gold dark:text-white/65">
          Hotel & Resort
        </span>
      </span>
    </Link>
  );
}
