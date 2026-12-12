"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { Locale } from "@/lib/locales";
import type { DialectPin, MapCopy } from "@/lib/types";

const DialectMap = dynamic(() => import("@/components/dialect-map").then((mod) => mod.DialectMap), {
  ssr: false,
  loading: () => <MapLoading />,
});

type MapSectionProps = {
  locale: Locale;
  title: string;
  eyebrow: string;
  copy: MapCopy;
  status: "ready" | "error";
  dialects: DialectPin[];
  soonLabel: string;
};

export function MapSection({ locale, title, eyebrow, copy, status, dialects, soonLabel }: MapSectionProps) {
  return (
    <section id="map" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <p className="text-sm font-semibold tracking-wide text-accent">{eyebrow}</p>
      <h2 className="display-type mt-2 text-5xl text-accent sm:text-6xl">{title}</h2>
      <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{copy.lead}</p>

      <div className="map-stage mt-8">
        {status === "error" ? (
          <p className="rounded-3xl bg-surface px-5 py-10 text-center font-serif text-lg" role="alert">
            {copy.error}
          </p>
        ) : (
          <DialectMap dialects={dialects} copy={copy} />
        )}
        <noscript>
          <p className="mt-4 text-sm">{copy.noscript}</p>
        </noscript>
      </div>

      <p className="mt-8">
        <Link href={`/${locale}/coming-soon`} className="font-semibold text-accent underline decoration-accent/40 underline-offset-4">
          {soonLabel}
        </Link>
      </p>
    </section>
  );
}

function MapLoading() {
  const label =
    typeof document !== "undefined" && document.documentElement.lang === "hy"
      ? "Քարտեզը բեռնվում է…"
      : "The map is loading…";

  return (
    <div
      role="status"
      className="grid h-[28rem] place-items-center rounded-3xl bg-bg-deep font-serif text-lg text-ink-soft sm:h-[34rem]"
    >
      {label}
    </div>
  );
}
