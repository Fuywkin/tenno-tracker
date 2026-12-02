export const runtime = "nodejs";

import { NextResponse } from "next/server";
import "reflect-metadata";
import WorldState, { fetchProxy as fetch } from "warframe-worldstate-parser";
import dayjs from "dayjs";
import { RelicTier, HöllvaniaCalendar, MissionType } from "@/app/types";

// https://api.warframestat.us/pc

export async function GET() {
  try {
    const ws = await fetch("https://api.warframe.com/cdn/worldState.php", {
      contentType: "text/html",
    })
      .then((res) => res.text())
      .catch((err) => {
        return NextResponse.json(
          { message: "Error fetching raw data", err },
          { status: 500 },
        );
      });

    const parsed = await WorldState.build(ws, {
      locale: "en",
    });

    const fissure = parsed.fissures.filter(
      (f) =>
        (f.tier === RelicTier.Lith ||
          f.tier === RelicTier.Meso ||
          f.tier === RelicTier.Neo ||
          f.tier === RelicTier.Axi ||
          f.tier === RelicTier.Omnia) &&
        (f.missionType === MissionType.Survival ||
          f.missionType === MissionType.Defense ||
          f.missionType === MissionType["Void Cascade"] ||
          f.missionTypeKey === MissionType.Survival ||
          f.missionTypeKey === MissionType.Defense ||
          f.missionTypeKey === MissionType["Void Cascade"]) &&
        !f.isStorm &&
        !f.expired,
    );

    const calendar = () => {
      return parsed.calendar.days.flatMap((day) => {
        const rewards = day.events.filter(
          (event) => event.type === HöllvaniaCalendar["Big Prize!"],
        );

        if (rewards.length === 0) return [];

        return [
          {
            date: day.date,
            rewards,
          },
        ];
      });
    };

    const filtered = fissure.map((f) => ({
      id: f.id,
      mission: f.missionType || f.missionTypeKey,
      relic: f.tier || f.tierNum,
      steelPath: f.isHard,
      planet: f.node || f.nodeKey,
      start: dayjs(f.activation).format("YYYY-MM-DD HH:mm"),
      end: dayjs(f.expiry).format("YYYY-MM-DD HH:mm"),
    }));

    return NextResponse.json(
      {
        message: "Fissures fetched",
        fissures: filtered,
        calendar: calendar(),
        cetus: parsed.cetusCycle,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching or parsing data:", error);
    return NextResponse.json(
      { message: "Error fetching or parsing data", error },
      { status: 500 },
    );
  }
}
