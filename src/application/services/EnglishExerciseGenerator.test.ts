import { describe, expect, it } from "vitest";
import { ENGLISH_FORMS } from "../../domain/models/EnglishVerb.ts";
import {
  IRREGULAR_ENGLISH_VERBS,
  REGULAR_ENGLISH_VERBS,
} from "../../domain/models/verbs/english/index.ts";
import { generateEnglishExercise } from "./EnglishExerciseGenerator.ts";

// Random draws: run each check several times to catch unlucky cases.
const RUNS = 50;

describe("English verbs", () => {
  it("regular verbs end in -ed, with the same past simple and past participle", () => {
    for (const verb of REGULAR_ENGLISH_VERBS) {
      expect(verb.pastSimple).toMatch(/ed$/);
      expect(verb.pastParticiple).toBe(verb.pastSimple);
    }
  });

  it("irregular verbs don't follow the -ed rule", () => {
    for (const verb of IRREGULAR_ENGLISH_VERBS) {
      expect(verb.pastSimple).not.toBe(`${verb.infinitive}ed`);
      expect(verb.pastSimple).not.toBe(`${verb.infinitive}d`);
    }
  });

  it("has no verb listed twice", () => {
    const infinitives = [
      ...IRREGULAR_ENGLISH_VERBS,
      ...REGULAR_ENGLISH_VERBS,
    ].map((verb) => verb.infinitive);
    expect(new Set(infinitives).size).toBe(infinitives.length);
  });
});

describe("generateEnglishExercise", () => {
  it("picks 10 different irregular verbs and 10 different regular verbs", () => {
    for (let run = 0; run < RUNS; run++) {
      const verbs = generateEnglishExercise().map((row) => row.verb);
      expect(verbs).toHaveLength(20);
      expect(new Set(verbs).size).toBe(20);
      expect(
        verbs.filter((verb) => IRREGULAR_ENGLISH_VERBS.includes(verb)),
      ).toHaveLength(10);
      expect(
        verbs.filter((verb) => REGULAR_ENGLISH_VERBS.includes(verb)),
      ).toHaveLength(10);
    }
  });

  it("gives each form to the student about as often as the others", () => {
    for (let run = 0; run < RUNS; run++) {
      const given = generateEnglishExercise().map((row) => row.given);
      for (const form of ENGLISH_FORMS) {
        const count = given.filter((g) => g === form).length;
        expect(count).toBeGreaterThanOrEqual(6);
        expect(count).toBeLessThanOrEqual(7);
      }
    }
  });
});
