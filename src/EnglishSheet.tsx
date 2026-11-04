import type { EnglishExerciseRow } from "./application/services/EnglishExerciseGenerator.ts";
import {
  ENGLISH_FORMS,
  type EnglishVerb,
} from "./domain/models/EnglishVerb.ts";
import Cell from "./Cell.tsx";
import { EXERCISES } from "./exercises.ts";

type Props = {
  rows: EnglishExerciseRow[];
  hidden: boolean;
  showSolutions: boolean;
};

const HEADERS = {
  infinitive: "Infinitive",
  pastSimple: "Past simple",
  pastParticiple: "Past participle",
};

const display = (verb: EnglishVerb, form: keyof typeof HEADERS) =>
  form === "infinitive" ? `to ${verb.infinitive}` : verb[form];

// One printable page. `hidden` only applies on screen: every sheet is printed.
function EnglishSheet({ rows, hidden, showSolutions }: Props) {
  const { title, instruction } = EXERCISES.english;

  return (
    <section className={hidden ? "sheet screen-hidden" : "sheet"}>
      <h2 className="print-only">Conjugaison – {title}</h2>
      <p>{instruction}</p>

      <table>
        <thead>
          <tr>
            {ENGLISH_FORMS.map((form) => (
              <th key={form}>{HEADERS[form]}</th>
            ))}
            <th>Traduction</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.verb.infinitive}>
              {ENGLISH_FORMS.map((form) => (
                <td key={form} className={row.given === form ? "verb" : ""}>
                  <Cell
                    content={display(row.verb, form)}
                    given={row.given === form}
                    showSolutions={showSolutions}
                  />
                </td>
              ))}
              <td>
                <Cell
                  content={row.verb.french}
                  given={false}
                  showSolutions={showSolutions}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default EnglishSheet;
