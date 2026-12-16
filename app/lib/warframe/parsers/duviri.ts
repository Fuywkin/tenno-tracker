import {
  DuviriChoice,
  DuviriCycle as DuviriCycleRaw,
} from "warframe-worldstate-parser";

export type DuviriCycle = {
  category: string | "normal" | "hard";
  choices: string[];
};

export function parseDuviri(duviriCycle: DuviriCycleRaw): DuviriCycle[] {
  return duviriCycle.choices.map((choice: DuviriChoice) => ({
    category: choice.category,
    choices: choice.choices,
  }));
}
