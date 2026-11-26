import type { IConjugator } from "../../domain/services/IConjugator.ts";
import { Tenses } from "../../domain/models/Tenses.ts";
import type { Verb } from "../../domain/models/Verb.ts";
import { Genders, Pronouns } from "../../domain/models/Pronouns.ts";
import { VerbGroups } from "../../domain/models/VerbGroups.ts";
import { Avoir } from "../../domain/models/verbs/auxiliaries/Avoir.ts";
import { Etre } from "../../domain/models/verbs/auxiliaries/Etre.ts";

// First group: parler -> parlé, second group: finir -> fini, "-dre" verbs of
// the third group: vendre -> vendu. Other verbs must define their participle.
export function pastParticiple(verb: Verb): string | undefined {
  if (verb.pastParticiple) {
    return verb.pastParticiple;
  }
  switch (verb.group) {
    case VerbGroups.first:
      return verb.infinitive.slice(0, -"er".length) + "é";
    case VerbGroups.second:
      return verb.infinitive.slice(0, -"ir".length) + "i";
    case VerbGroups.third:
      if (verb.infinitive.endsWith("dre")) {
        return verb.infinitive.slice(0, -"re".length) + "u";
      }
  }
}

// With être, the participle agrees with the subject. The gender of je, tu,
// nous and vous can't be told from the pronoun: both spellings are given.
function etreAgreement(pronoun: Pronouns, gender: Genders): string {
  const feminine = gender === Genders.feminine;
  switch (pronoun) {
    case Pronouns.je:
    case Pronouns.tu:
      return "(e)";
    case Pronouns.nous:
    case Pronouns.vous:
      return "(e)s";
    case Pronouns.il:
      return feminine ? "e" : "";
    case Pronouns.ils:
      return feminine ? "es" : "s";
  }
}

// The auxiliary, conjugated in the matching simple tense, followed by the past
// participle (il est parti, elles avaient fini).
export class CompoundConjugator<
  Tense extends Tenses,
> implements IConjugator<Tense> {
  constructor(
    public readonly tense: Tense,
    private readonly auxiliaryConjugator: IConjugator<Tenses>,
  ) {}

  conjugate(
    verb: Verb,
    pronoun: Pronouns,
    gender: Genders = Genders.masculine,
  ): string {
    const participle = pastParticiple(verb);
    if (participle === undefined) {
      throw new Error(
        `Unable to conjugate ${verb.infinitive} with ${pronoun} in ${this.tense}`,
      );
    }
    const withEtre = verb.auxiliary === "être";
    const auxiliary = this.auxiliaryConjugator.conjugate(
      withEtre ? Etre : Avoir,
      pronoun,
    );
    const agreement = withEtre ? etreAgreement(pronoun, gender) : "";
    return `${auxiliary} ${participle}${agreement}`;
  }
}
