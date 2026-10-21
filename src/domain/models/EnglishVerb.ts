export type EnglishVerb = {
  // Without "to": "do", not "to do".
  infinitive: string;
  pastSimple: string;
  pastParticiple: string;
};

export type EnglishForms = "infinitive" | "pastSimple" | "pastParticiple";

export const ENGLISH_FORMS: readonly EnglishForms[] = [
  "infinitive",
  "pastSimple",
  "pastParticiple",
];
