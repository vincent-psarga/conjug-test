import type { GermanExerciseRow } from "./application/services/GermanExerciseGenerator.ts";
import { GERMAN_FORMS } from "./domain/models/GermanVerb.ts";
import Cell from "./Cell.tsx";
import { EXERCISES } from "./exercises.ts";

type Props = {
  rows: GermanExerciseRow[];
  hidden: boolean;
  showSolutions: boolean;
};

const HEADERS = {
  infinitive: "Infinitif",
  present: "Présent",
  preterite: "Prétérit",
  perfect: "Parfait",
};

// One printable page. `hidden` only applies on screen: every sheet is printed.
function GermanSheet({ rows, hidden, showSolutions }: Props) {
  const { title, instruction } = EXERCISES.german;

  return (
    <section className={hidden ? "sheet screen-hidden" : "sheet"}>
      <h2 className="print-only">Conjugaison – {title}</h2>
      <p>{instruction}</p>

      <table>
        <thead>
          <tr>
            {GERMAN_FORMS.map((form) => (
              <th key={form}>{HEADERS[form]}</th>
            ))}
            <th>Sens</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.verb.infinitive}>
              {GERMAN_FORMS.map((form) => (
                <td key={form} className={row.given === form ? "verb" : ""}>
                  <Cell
                    content={row.verb[form]}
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

export default GermanSheet;
