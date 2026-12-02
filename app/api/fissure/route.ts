import { NextResponse } from "next/server";
import "reflect-metadata";
import WorldState, { fetchProxy as fetch } from "warframe-worldstate-parser";
import dayjs from "dayjs";
import { RelicTier, HöllvaniaCalendar, MissionType } from "@/app/types";

// https://api.warframestat.us/pc

export async function GET() {
  try {
    const response = await fetch(
      "https://api.warframe.com/cdn/worldState.php",
      {
        contentType: "text/html",
      },
    );

    const ws = await response.text();

    console.log("[Fissure] Raw response:", {
      length: ws.length,
      preview: ws.slice(0, 200),
    });

    if (!ws.trim()) {
      throw new Error("Warframe API returned an empty response");
    }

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
  } catch (error: unknown) {
    const details =
      error instanceof Error
        ? {
            name: error.name,
            message: error.message,
            stack: error.stack,
            cause: error.cause,
          }
        : error;

    console.error("[API /fissure] Error:", details);

    return Response.json(
      {
        message: "Error fetching or parsing data",
        error:
          error instanceof Error
            ? {
                name: error.name,
                message: error.message,
              }
            : String(error),
      },
      { status: 500 },
    );
  }
}
