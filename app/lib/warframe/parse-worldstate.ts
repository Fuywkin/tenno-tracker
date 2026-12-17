import "reflect-metadata";
import { WorldState } from "warframe-worldstate-parser";

import { parseArchon } from "./parsers/archon";
import { parseBaroki } from "./parsers/baroki";
import { parseCalendar } from "./parsers/calendar";
import { parseCetus } from "./parsers/cetus";
import { parseClan } from "./parsers/clan";
import { parseDuviri } from "./parsers/duviri";
import { parseFissures } from "./parsers/fissures";
import { parseTeshin } from "./parsers/teshin";
import { parseArchimedeas } from "./parsers/archimedeas";

export async function parseWorldState(raw: string) {
  const data = await WorldState.build(raw, {
    locale: "en",
  });

  return {
    fissures: parseFissures(data.fissures),
    calendar: parseCalendar(data.calendar),
    duviri: parseDuviri(data.duviriCycle),
    teshin: parseTeshin(data.steelPath),
    clan: parseClan(data.clanWeeklyInitiative),
    archon: parseArchon(data.archonHunt),
    baroki: parseBaroki(data.voidTraders),
    archimedeas: parseArchimedeas(data.archimedeas),
    cetus: parseCetus(data.cetusCycle),
  };
}
