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
  verb("fahren", "fährt", "fuhr", "ist gefahren", "aller (en véhicule)"),
  verb("schlafen", "schläft", "schlief", "hat geschlafen", "dormir"),
  verb("sehen", "sieht", "sah", "hat gesehen", "voir"),
  verb("vergessen", "vergisst", "vergaß", "hat vergessen", "oublier"),
  verb("verstehen", "versteht", "verstand", "hat verstanden", "comprendre"),
  verb("kommen", "kommt", "kam", "ist gekommen", "venir"),
  verb("bleiben", "bleibt", "blieb", "ist geblieben", "rester"),
  verb("schreiben", "schreibt", "schrieb", "hat geschrieben", "écrire"),
  verb("lesen", "liest", "las", "hat gelesen", "lire"),
];
