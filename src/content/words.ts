import type { Locale } from "@/lib/locales";

export type DialectWord = {
  id: string;
  headword: string;
  romanization: string;
  literary: string;
  aliases: string[];
  meaning: Record<Locale, string>;
  question: Record<Locale, string>;
  explanation: Record<Locale, string>;
  audioAvailable: boolean;
};

export const dialectWords: DialectWord[] = [
  {
    id: "akhchi",
    headword: "ախչի",
    romanization: "akhchi",
    literary: "աղջիկ",
    aliases: ["ախչի", "akhchi", "axchi"],
    meaning: {
      hy: "աղջիկ· նաև օգտագործվում է որպես ծանոթ դիմելաձև",
      en: "girl; also used as a familiar form of address",
    },
    question: {
      hy: "Ի՞նչ է նշանակում «ախչի»։",
      en: "What does “ախչի” mean?",
    },
    explanation: {
      hy: "«Ախչի»-ն բարբառային/խոսակցական ձև է գրական «աղջիկ»-ի համար։ Հնչյունական տեղաշարժը (ղ → խ) հաճախ է հանդիպում բարբառներում։ Տոնը և գործածությունը կարող են տարբերվել ըստ շրջանի.",
      en: "“Ախչի” is a colloquial/dialectal form of literary “աղջիկ” (girl). The phonetic shift (ղ → խ) is common in dialects. Tone and usage can vary by region.",
    },
    audioAvailable: false,
  },
  {
    id: "knik",
    headword: "կնիկ",
    romanization: "knik",
    literary: "կին",
    aliases: ["կնիկ", "knik"],
    meaning: {
      hy: "կին· նաև՝ ամուսնու կինը",
      en: "woman; also a wife",
    },
    question: {
      hy: "Ի՞նչ է նշանակում «կնիկ»։",
      en: "What does “կնիկ” mean?",
    },
    explanation: {
      hy: "«Կնիկ»-ը գրական «կին»-ի բարբառային բառն է։ Գյումրիում, Արցախում, Սյունիքում և Գավառում այն նշանակում է թե՛ կին, թե՛ ամուսին։",
      en: "“Կնիկ” is the dialect word for literary “կին”. In Gyumri, Artsakh, Syunik, and Gavar it means both a woman and a wife.",
    },
    audioAvailable: false,
  },
  {
    id: "akhper",
    headword: "ախպեր",
    romanization: "akhper",
    literary: "եղբայր",
    aliases: ["ախպեր", "աղբեր", "akhper", "axper", "aghper", "aghber"],
    meaning: {
      hy: "եղբայր",
      en: "brother",
    },
    question: {
      hy: "Ի՞նչ է նշանակում «ախպեր»։",
      en: "What does “ախպեր” mean?",
    },
    explanation: {
      hy: "«Ախպեր»-ը (նաև «աղբեր») գրական «եղբայր»-ի ձևն է։ Այն բնորոշ է Գյումրիի խոսքին՝ կարնո բարբառի հետքով։",
      en: "“Ախպեր” (also “աղբեր”) is the form of literary “եղբայր” (brother). It is characteristic of Gyumri speech, in the Karin dialect line.",
    },
    audioAvailable: false,
  },
  {
    id: "khokha",
    headword: "խոխա",
    romanization: "khokha",
    literary: "երեխա",
    aliases: ["խոխա", "khokha", "xoxa"],
    meaning: {
      hy: "երեխա· մանուկ",
      en: "child; kid",
    },
    question: {
      hy: "Ի՞նչ է նշանակում «խոխա»։",
      en: "What does “խոխա” mean?",
    },
    explanation: {
      hy: "«Խոխա»-ն գրական «երեխա»-ի բարբառային բառն է։ Այն Արցախի բարբառով է։",
      en: "“Խոխա” is a dialect word for literary “երեխա” (child). It belongs to the Artsakh dialect.",
    },
    audioAvailable: false,
  },
];

function normalizeQuery(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function findDialectWord(query: string): DialectWord | undefined {
  const normalized = normalizeQuery(query);
  if (!normalized) return undefined;

  return dialectWords.find((word) => {
    const keys = [word.headword, word.romanization, word.literary, ...word.aliases];
    return keys.some((key) => normalizeQuery(key) === normalized);
  });
}

export function localizeWord(word: DialectWord, locale: Locale) {
  return {
    id: word.id,
    headword: word.headword,
    romanization: word.romanization,
    literary: word.literary,
    meaning: word.meaning[locale],
    question: word.question[locale],
    explanation: word.explanation[locale],
    audioAvailable: word.audioAvailable,
  };
}

export type LocalizedWord = ReturnType<typeof localizeWord>;
