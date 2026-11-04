import { useState } from "react";
import {
  ALL_GROUPS,
  ALL_TENSES,
  DEFAULT_TENSES,
  generateExercise,
} from "./application/services/ExerciseGenerator.ts";
import type { Tenses } from "./domain/models/Tenses.ts";
import type { VerbGroups } from "./domain/models/VerbGroups.ts";
import { generateEnglishExercise } from "./application/services/EnglishExerciseGenerator.ts";
import EnglishSheet from "./EnglishSheet.tsx";
import { generateGermanExercise } from "./application/services/GermanExerciseGenerator.ts";
import GermanSheet from "./GermanSheet.tsx";
import ExerciseSheet from "./ExerciseSheet.tsx";
import {
  EXERCISES,
  GROUP_LABELS,
  type FrenchMode,
  type Mode,
} from "./exercises.ts";
import MultiSelect from "./MultiSelect.tsx";

const MODES = Object.keys(EXERCISES) as Mode[];
const FRENCH_MODES: FrenchMode[] = ["retrouver", "conjuguer"];

// Each exercise gets its own rows so one sheet doesn't give away the other's answers.
function generateSheets(tenses: Tenses[], groups: VerbGroups[]) {
  return {
    retrouver: generateExercise(tenses, groups),
    conjuguer: generateExercise(tenses, groups),
  };
}

function App() {
  const [mode, setMode] = useState<Mode>("retrouver");
  const [tenses, setTenses] = useState<Tenses[]>(DEFAULT_TENSES);
  const [groups, setGroups] = useState<VerbGroups[]>(ALL_GROUPS);
  const [showSolutions, setShowSolutions] = useState(false);
  const [sheets, setSheets] = useState(() => generateSheets(tenses, groups));
  // Tenses and verb groups don't apply to the English and German exercises.
  const [englishRows, setEnglishRows] = useState(generateEnglishExercise);
  const [germanRows, setGermanRows] = useState(generateGermanExercise);

  const changeTenses = (next: Tenses[]) => {
    setTenses(next);
    setSheets(generateSheets(next, groups));
  };

  const changeGroups = (next: VerbGroups[]) => {
    setGroups(next);
    setSheets(generateSheets(tenses, next));
  };

  return (
    <main>
      <header className="screen-only">
        <h1>Conjugaison</h1>
        <div className="actions">
          {MODES.map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {EXERCISES[m].title}
            </button>
          ))}
        </div>
        <div
          className={
            FRENCH_MODES.includes(mode as FrenchMode)
              ? "filters"
              : "filters hidden"
          }
        >
          <MultiSelect
            label="Temps"
            legend="Temps utilisés dans l’exercice"
            options={ALL_TENSES}
            selected={tenses}
            onChange={changeTenses}
          />
          <MultiSelect
            label="Verbes"
            legend="Groupes de verbes utilisés dans l’exercice"
            options={ALL_GROUPS}
            selected={groups}
            onChange={changeGroups}
            format={(group) => GROUP_LABELS[group]}
          />
        </div>
        <div className="actions">
          <button
            onClick={() => {
              setSheets(generateSheets(tenses, groups));
              setEnglishRows(generateEnglishExercise());
              setGermanRows(generateGermanExercise());
            }}
          >
            Nouvelle fiche
          </button>
          <button onClick={() => window.print()}>Imprimer</button>
          <button
            aria-pressed={showSolutions}
            onClick={() => setShowSolutions(!showSolutions)}
          >
            Solutions
          </button>
        </div>
      </header>

      {FRENCH_MODES.map((m) => (
        <ExerciseSheet
          key={m}
          mode={m}
          rows={sheets[m]}
          tenses={tenses}
          hidden={m !== mode}
          showSolutions={showSolutions}
        />
      ))}
      <EnglishSheet
        rows={englishRows}
        hidden={mode !== "english"}
        showSolutions={showSolutions}
      />
      <GermanSheet
        rows={germanRows}
        hidden={mode !== "german"}
        showSolutions={showSolutions}
      />
    </main>
  );
}

export default App;
