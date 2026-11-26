import {
  type ExerciseRow,
  rowPronoun,
} from "./application/services/ExerciseGenerator.ts";
import type { Tenses } from "./domain/models/Tenses.ts";
import Cell from "./Cell.tsx";
import { EXERCISES, type FrenchMode } from "./exercises.ts";

type Props = {
  mode: FrenchMode;
  rows: ExerciseRow[];
  tenses: Tenses[];
  hidden: boolean;
  showSolutions: boolean;
};

// One printable page. `hidden` only applies on screen: every sheet is printed.
function ExerciseSheet({ mode, rows, tenses, hidden, showSolutions }: Props) {
  const cell = (content: string, given: boolean) => (
    <Cell content={content} given={given} showSolutions={showSolutions} />
  );
  const conjuguer = mode === "conjuguer";

  return (
    <section className={hidden ? "sheet screen-hidden" : "sheet"}>
      <h2 className="print-only">Conjugaison – {EXERCISES[mode].title}</h2>
      <p>{EXERCISES[mode].instruction}</p>
      <p className="print-only">Temps : {tenses.join(", ")}</p>

      <table>
        <thead>
          <tr>
            <th>Pronom</th>
            <th>Verbe (infinitif)</th>
            <th>Verbe (conjugué)</th>
            <th>Temps</th>
          </tr>
        </thead>
        <tbody>
          {/* Verbs repeat when only auxiliaries are selected: key by position. */}
          {rows.map((row, i) => (
            <tr key={i}>
              <td>{cell(rowPronoun(row, !conjuguer), conjuguer)}</td>
              <td>{cell(row.verb.infinitive, conjuguer)}</td>
              <td className="verb">{cell(row.form, !conjuguer)}</td>
              <td>{cell(row.tense, conjuguer)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ExerciseSheet;
