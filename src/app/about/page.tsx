import Image from "next/image";
import { SectionTitle } from "@/components/section-title";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export default function AboutPage() {
  return (
    <main className="marble min-h-screen">
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[.92fr_1.08fr]">
        <div className="relative min-h-[440px] overflow-hidden rounded-[4px] shadow-luxury">
          <Image
            src="/menu/bole-signature-latte.png"
            alt="Bagay café experience"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="self-center rounded-[4px] border border-bagay-gold/15 bg-white/90 p-7 shadow-luxury backdrop-blur dark:border-white/10 dark:bg-white/[.06] sm:p-9">
          <SectionTitle
            eyebrow="About"
            title={site.name}
            copy="Bagay Hotel & Resort brings together calm hospitality, polished dining, and café favorites for guests who appreciate refined simplicity."
          />
          <div className="space-y-4 text-sm leading-7 text-bagay-ink/70 dark:text-white/70">
            <p>
              This digital menu is designed for effortless mobile browsing with
              clear categories, search, and transparent pricing throughout your
              stay.
            </p>
            <p>
              From morning breakfast and specialty coffee to fresh juices,
              plates, and desserts, every item is presented with the care and
              clarity expected of world-class hospitality.
            </p>
          </div>
        </div>
      </section>
      <footer className="border-t border-bagay-gold/20 px-4 py-10 text-center dark:border-white/10">
        <p className="font-serif text-xl font-semibold text-bagay-ink dark:text-white">
          {site.name}
        </p>
      </footer>
    </main>
  );
}
