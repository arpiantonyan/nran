import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locales";

type HeroProps = {
  locale: Locale;
  hero: Dictionary["hero"];
};

export function Hero({ locale, hero }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/hero-heritage.webp"
        alt=""
        fill
        priority
        quality={75}
        sizes="100vw"
        className="pointer-events-none object-cover object-center select-none"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/90 via-bg/45 to-transparent md:from-bg/85 md:via-bg/30"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg"
      />
      <div className="relative mx-auto flex min-h-[30rem] max-w-6xl items-center px-5 py-16 sm:min-h-[34rem] sm:px-8 md:min-h-[40rem] md:py-24">
        <div className="max-w-xl">
          <p className="text-sm font-semibold tracking-wide text-accent">{hero.eyebrow}</p>
          <h1 className="display-type mt-3 text-6xl text-accent sm:text-7xl">{hero.title}</h1>
          <p className="mt-5 font-serif text-xl leading-relaxed text-ink sm:text-2xl">{hero.lead}</p>
          <p className="mt-4 font-serif text-lg leading-relaxed text-ink-soft">{hero.body}</p>
          <Link href={`/${locale}#map`} className="btn mt-8">
            {hero.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
