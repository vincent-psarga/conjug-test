export enum Pronouns {
  je = "je",
  tu = "tu",
  il = "il/elle/on",
  nous = "nous",
  vous = "vous",
  ils = "ils/elles",
}

// Only shows for the 3rd person (il or elle, ils or elles), and only changes
// the form in compound tenses with être (elle est partie).
export enum Genders {
  masculine = "masculin",
  feminine = "féminin",
}

export function pronounLabel(pronoun: Pronouns, gender: Genders): string {
  const feminine = gender === Genders.feminine;
  switch (pronoun) {
    case Pronouns.il:
      return feminine ? "elle" : "il";
    case Pronouns.ils:
      return feminine ? "elles" : "ils";
    default:
      return pronoun;
  }
}
