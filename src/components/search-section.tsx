"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import {
  dialectWords,
  findDialectWord,
  localizeWord,
  type LocalizedWord,
} from "@/content/words";
import type { Locale } from "@/lib/locales";

export type SearchCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  placeholder: string;
  search: string;
  badge: string;
  meaning: string;
  literary: string;
  audio: string;
  audioMissing: string;
  explore: string;
  hideAi: string;
  verify: string;
  empty: string;
  notFound: string;
  tryWords: string;
  aiLabel: string;
};

type SearchSectionProps = {
  locale: Locale;
  copy: SearchCopy;
};

export function SearchSection({ locale, copy }: SearchSectionProps) {
  const inputId = useId();
  const resultId = useId();
  const [query, setQuery] = useState("ախչի");
  const [result, setResult] = useState<LocalizedWord | null>(() => {
    const word = findDialectWord("ախչի");
    return word ? localizeWord(word, locale) : null;
  });
  const [searched, setSearched] = useState(true);
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    setResult((current) => {
      if (!current) return current;
      const word = findDialectWord(current.headword);
      return word ? localizeWord(word, locale) : current;
    });
  }, [locale]);

  function runSearch(raw: string) {
    const word = findDialectWord(raw);
    setSearched(true);
    setAiOpen(false);
    setResult(word ? localizeWord(word, locale) : null);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch(query);
  }

  function tryExample(headword: string) {
    setQuery(headword);
    runSearch(headword);
  }

  return (
    <section id="search" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <p className="text-sm font-semibold tracking-wide text-accent">{copy.eyebrow}</p>
      <h2 className="display-type mt-2 text-5xl text-accent sm:text-6xl">{copy.title}</h2>
      <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{copy.lead}</p>

      <form
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
        onSubmit={onSubmit}
        role="search"
        aria-label={copy.title}
      >
        <label className="sr-only" htmlFor={inputId}>
          {copy.placeholder}
        </label>
        <div className="flex min-h-12 flex-1 items-center gap-3 rounded-full border border-line bg-surface px-4 shadow-[var(--shadow)]">
          <SearchIcon />
          <input
            id={inputId}
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.placeholder}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent py-3 text-lg outline-none placeholder:text-ink-soft/70"
          />
        </div>
        <button type="submit" className="btn shrink-0 px-8">
          {copy.search}
        </button>
      </form>

      <p className="mt-4 text-sm text-ink-soft">
        <span className="font-semibold text-ink">{copy.tryWords} </span>
        {dialectWords.map((word, index) => (
          <span key={word.id}>
            {index > 0 ? " · " : null}
            <button
              type="button"
              className="font-semibold text-accent underline decoration-accent/35 underline-offset-4"
              onClick={() => tryExample(word.headword)}
            >
              {word.headword}
            </button>
          </span>
        ))}
      </p>

      <div className="mt-8" aria-live="polite" id={resultId}>
        {!searched ? (
          <p className="font-serif text-lg text-ink-soft">{copy.empty}</p>
        ) : !result ? (
          <p className="rounded-3xl border border-line bg-surface px-5 py-8 font-serif text-lg text-ink-soft">
            {copy.notFound}
          </p>
        ) : (
          <div className={`grid gap-5 ${aiOpen ? "lg:grid-cols-2" : ""}`}>
            <article className="rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)] sm:p-6">
              <p className="inline-flex rounded-full bg-[#f3d9b0] px-3 py-1 text-xs font-semibold tracking-wide text-accent-deep">
                {copy.badge}
              </p>
              <h3 className="display-type mt-4 text-5xl text-accent">{result.headword}</h3>
              <p className="mt-1 text-ink-soft">/{result.romanization}/</p>

              <dl className="mt-6 space-y-3 font-serif text-lg leading-relaxed">
                <div>
                  <dt className="inline font-sans text-sm font-semibold tracking-wide text-accent">
                    {copy.meaning}{" "}
                  </dt>
                  <dd className="inline text-ink">{result.meaning}</dd>
                </div>
                <div>
                  <dt className="inline font-sans text-sm font-semibold tracking-wide text-accent">
                    {copy.literary}{" "}
                  </dt>
                  <dd className="inline text-ink">{result.literary}</dd>
                </div>
                <div>
                  <dt className="inline font-sans text-sm font-semibold tracking-wide text-accent">
                    {copy.audio}{" "}
                  </dt>
                  <dd className="inline text-ink-soft">
                    {result.audioAvailable ? null : copy.audioMissing}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                className="btn btn-ghost mt-6"
                aria-expanded={aiOpen}
                aria-controls={aiOpen ? `${resultId}-ai` : undefined}
                onClick={() => setAiOpen((open) => !open)}
              >
                <span aria-hidden="true">{aiOpen ? "−" : "+"}</span>
                {aiOpen ? copy.hideAi : copy.explore}
              </button>
            </article>

            {aiOpen ? (
              <aside
                id={`${resultId}-ai`}
                className="flex flex-col rounded-3xl border border-line bg-bg-deep/55 p-5 sm:p-6"
                aria-label={copy.aiLabel}
              >
                <div className="ms-auto max-w-[90%] rounded-3xl rounded-be-md bg-accent px-4 py-3 text-white">
                  {result.question}
                </div>
                <div className="mt-4 max-w-[95%] rounded-3xl rounded-bs-md border border-line bg-surface px-4 py-3 font-serif text-lg leading-relaxed text-ink">
                  {result.explanation}
                </div>
                <p
                  role="note"
                  className="mt-auto pt-5 text-sm leading-relaxed text-accent-deep"
                >
                  <span className="inline-block rounded-2xl bg-[#f6e2a8] px-3 py-2">
                    {copy.verify}
                  </span>
                </p>
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-ink-soft" aria-hidden="true" fill="none">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16.2 16.2L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
