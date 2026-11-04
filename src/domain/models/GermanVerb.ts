export type GermanVerb = {
  infinitive: string;
  // Conjugated forms are for the 3rd person singular (er/sie/es).
  present: string;
  preterite: string;
  // With its auxiliary: "ist gegangen", "hat gegessen".
  perfect: string;
  // Never given to the student, they always have to find it.
  french: string;
};

export type GermanForms = "infinitive" | "present" | "preterite" | "perfect";

export const GERMAN_FORMS: readonly GermanForms[] = [
  "infinitive",
  "present",
  "preterite",
  "perfect",
];
