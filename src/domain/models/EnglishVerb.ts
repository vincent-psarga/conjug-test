export type EnglishVerb = {
  // Without "to": "do", not "to do".
  infinitive: string;
  pastSimple: string;
  pastParticiple: string;
  // Never given to the student, they always have to find it.
  french: string;
};

export type EnglishForms = "infinitive" | "pastSimple" | "pastParticiple";

export const ENGLISH_FORMS: readonly EnglishForms[] = [
  "infinitive",
  "pastSimple",
  "pastParticiple",
];
