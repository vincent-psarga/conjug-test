import type { GermanVerb } from "../../GermanVerb.ts";

const verb = (
  infinitive: string,
  present: string,
  preterite: string,
  perfect: string,
  french: string,
): GermanVerb => ({ infinitive, present, preterite, perfect, french });

export const GERMAN_VERBS: readonly GermanVerb[] = [
  verb("sein", "ist", "war", "ist gewesen", "être"),
  verb("haben", "hat", "hatte", "hat gehabt", "avoir"),
  verb("essen", "isst", "aß", "hat gegessen", "manger"),
  verb("trinken", "trinkt", "trank", "hat getrunken", "boire"),
  verb("gehen", "geht", "ging", "ist gegangen", "aller"),
];
