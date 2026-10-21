import {
  ENGLISH_FORMS,
  type EnglishForms,
  type EnglishVerb,
} from "../../domain/models/EnglishVerb.ts";
import {
  IRREGULAR_ENGLISH_VERBS,
  REGULAR_ENGLISH_VERBS,
} from "../../domain/models/verbs/english/index.ts";
import { distributeEvenly, shuffle } from "./ExerciseGenerator.ts";

export type EnglishExerciseRow = {
  verb: EnglishVerb;
  // The only form given to the student, they fill in the other ones.
  given: EnglishForms;
};

export const IRREGULAR_VERBS_PER_EXERCISE = 10;
export const REGULAR_VERBS_PER_EXERCISE = 10;

export function generateEnglishExercise(): EnglishExerciseRow[] {
  const verbs = shuffle([
    ...shuffle(IRREGULAR_ENGLISH_VERBS).slice(0, IRREGULAR_VERBS_PER_EXERCISE),
    ...shuffle(REGULAR_ENGLISH_VERBS).slice(0, REGULAR_VERBS_PER_EXERCISE),
  ]);
  const givenForms = distributeEvenly(ENGLISH_FORMS, verbs.length);
  return verbs.map((verb, i) => ({ verb, given: givenForms[i] }));
}
