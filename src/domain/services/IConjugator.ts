import type { Tenses } from "../models/Tenses.ts";
import type { Verb } from "../models/Verb.ts";
import type { Genders, Pronouns } from "../models/Pronouns.ts";

export interface IConjugator<Tense extends Tenses> {
  tense: Tense;
  // The gender only matters to compound tenses.
  conjugate(verb: Verb, pronoun: Pronouns, gender?: Genders): string;
}
