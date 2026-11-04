import { VerbGroups } from "./domain/models/VerbGroups.ts";

export type FrenchMode = "retrouver" | "conjuguer";
export type Mode = FrenchMode | "english" | "german";

export const EXERCISES: Record<Mode, { title: string; instruction: string }> = {
  retrouver: {
    title: "Exercice 1 : retrouver",
    instruction:
      "Retrouve le pronom, l’infinitif et le temps de chaque verbe conjugué.",
  },
  conjuguer: {
    title: "Exercice 2 : conjuguer",
    instruction: "Conjugue chaque verbe avec le pronom et au temps indiqué.",
  },
  english: {
    title: "Exercice 3 : anglais",
    instruction:
      "Fill in the missing forms of each verb and translate it into French.",
  },
  german: {
    title: "Exercice 4 : allemand",
    instruction:
      "Complète les formes manquantes de chaque verbe (à la 3e personne du singulier) et donne son sens en français.",
  },
};

export const GROUP_LABELS: Record<VerbGroups, string> = {
  [VerbGroups.auxiliaries]: "auxiliaires",
  [VerbGroups.first]: "1er groupe",
  [VerbGroups.second]: "2e groupe",
  [VerbGroups.third]: "3e groupe",
};
