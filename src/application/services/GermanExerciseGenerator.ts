import {
  GERMAN_FORMS,
  type GermanForms,
  type GermanVerb,
} from "../../domain/models/GermanVerb.ts";
import { GERMAN_VERBS } from "../../domain/models/verbs/german/index.ts";
import { distributeEvenly, shuffle } from "./ExerciseGenerator.ts";

export type GermanExerciseRow = {
  verb: GermanVerb;
  // The only form given to the student, they fill in the other ones.
  given: GermanForms;
};

export function generateGermanExercise(): GermanExerciseRow[] {
  const verbs = shuffle(GERMAN_VERBS);
  const givenForms = distributeEvenly(GERMAN_FORMS, verbs.length);
  return verbs.map((verb, i) => ({ verb, given: givenForms[i] }));
}
