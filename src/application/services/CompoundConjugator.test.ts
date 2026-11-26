import { describe, expect, it } from "vitest";
import { Genders, Pronouns } from "../../domain/models/Pronouns.ts";
import { Tenses } from "../../domain/models/Tenses.ts";
import type { Verb } from "../../domain/models/Verb.ts";
import { Avoir } from "../../domain/models/verbs/auxiliaries/Avoir.ts";
import { Etre } from "../../domain/models/verbs/auxiliaries/Etre.ts";
import { Arriver } from "../../domain/models/verbs/first/Arriver.ts";
import { Parler } from "../../domain/models/verbs/first/Parler.ts";
import { Finir } from "../../domain/models/verbs/second/Finir.ts";
import { Aller } from "../../domain/models/verbs/third/Aller.ts";
import { Prendre } from "../../domain/models/verbs/third/Prendre.ts";
import { Vendre } from "../../domain/models/verbs/third/Vendre.ts";
import { conjugate } from "./ExerciseGenerator.ts";
import { pastParticiple } from "./CompoundConjugator.ts";
import { UnknownThirdGroupVerb } from "./testVerbs.ts";

const conjugateAll = (verb: Verb, tense: Tenses, gender: Genders) =>
  Object.values(Pronouns)
    .map((pronoun) => conjugate(verb, pronoun, tense, gender))
    .join(", ");

describe("pastParticiple", () => {
  it.each([
    [Parler, "parlé"],
    [Finir, "fini"],
    [Vendre, "vendu"],
    [Prendre, "pris"],
    [Etre, "été"],
    [Avoir, "eu"],
  ])("gives the participle of %o", (verb, expected) => {
    expect(pastParticiple(verb)).toBe(expected);
  });
});

describe("CompoundConjugator", () => {
  it.each([
    [
      Tenses.PasseCompose,
      "ai parlé, as parlé, a parlé, avons parlé, avez parlé, ont parlé",
    ],
    [
      Tenses.PlusQueParfait,
      "avais parlé, avais parlé, avait parlé, avions parlé, aviez parlé, avaient parlé",
    ],
    [
      Tenses.FuturAnterieur,
      "aurai parlé, auras parlé, aura parlé, aurons parlé, aurez parlé, auront parlé",
    ],
    [
      Tenses.PasseAnterieur,
      "eus parlé, eus parlé, eut parlé, eûmes parlé, eûtes parlé, eurent parlé",
    ],
    [
      Tenses.ConditionnelPasse,
      "aurais parlé, aurais parlé, aurait parlé, aurions parlé, auriez parlé, auraient parlé",
    ],
  ])("conjugates with avoir in the %s", (tense, expected) => {
    expect(conjugateAll(Parler, tense, Genders.masculine)).toBe(expected);
  });

  it("doesn't change the participle with avoir for the feminine", () => {
    expect(
      conjugate(Finir, Pronouns.ils, Tenses.PasseCompose, Genders.feminine),
    ).toBe("ont fini");
  });

  it.each([
    [
      Genders.masculine,
      "suis allé(e), es allé(e), est allé, sommes allé(e)s, êtes allé(e)s, sont allés",
    ],
    [
      Genders.feminine,
      "suis allé(e), es allé(e), est allée, sommes allé(e)s, êtes allé(e)s, sont allées",
    ],
  ])("agrees with the %s subject with être", (gender, expected) => {
    expect(conjugateAll(Aller, Tenses.PasseCompose, gender)).toBe(expected);
  });

  it("uses être in every compound tense of an être verb", () => {
    expect(
      conjugate(
        Arriver,
        Pronouns.ils,
        Tenses.ConditionnelPasse,
        Genders.feminine,
      ),
    ).toBe("seraient arrivées");
  });

  it("conjugates être and avoir with avoir", () => {
    expect(conjugate(Etre, Pronouns.nous, Tenses.PlusQueParfait)).toBe(
      "avions été",
    );
    expect(conjugate(Avoir, Pronouns.il, Tenses.PasseAnterieur)).toBe("eut eu");
  });

  it("throws when the participle is unknown", () => {
    expect(() =>
      conjugate(UnknownThirdGroupVerb, Pronouns.je, Tenses.PasseCompose),
    ).toThrow("Unable to conjugate inconnoir with je in passé composé");
  });
});
