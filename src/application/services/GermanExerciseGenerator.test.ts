import { describe, expect, it } from "vitest";
import { GERMAN_FORMS } from "../../domain/models/GermanVerb.ts";
import { GERMAN_VERBS } from "../../domain/models/verbs/german/index.ts";
import { generateGermanExercise } from "./GermanExerciseGenerator.ts";

// Random draws: run each check several times to catch unlucky cases.
const RUNS = 50;

describe("German verbs", () => {
  it("has a perfect made of an auxiliary and a past participle", () => {
    for (const verb of GERMAN_VERBS) {
      expect(verb.perfect).toMatch(/^(hat|ist) ge\S+$/);
    }
  });
});

describe("generateGermanExercise", () => {
  it("uses every German verb once", () => {
    for (let run = 0; run < RUNS; run++) {
      const verbs = generateGermanExercise().map((row) => row.verb);
      expect(verbs).toHaveLength(GERMAN_VERBS.length);
      expect(new Set(verbs)).toEqual(new Set(GERMAN_VERBS));
    }
  });

  it("gives each form to the student about as often as the others", () => {
    for (let run = 0; run < RUNS; run++) {
      const given = generateGermanExercise().map((row) => row.given);
      for (const form of GERMAN_FORMS) {
        const count = given.filter((g) => g === form).length;
        expect(count).toBeGreaterThanOrEqual(1);
        expect(count).toBeLessThanOrEqual(2);
      }
    }
  });
});
