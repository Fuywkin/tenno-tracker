import {
  HöllvaniaCalendarRewardType,
  MissionType,
  RelicTier,
} from "@/app/types";
import dayjs from "dayjs";
import { connection, NextResponse } from "next/server";
import "reflect-metadata";
import { WorldState } from "warframe-worldstate-parser";
import warframePublicExport from "warframe-public-export-plus";

// https://api.warframestat.us/pc
// https://api.warframe.com/cdn/worldState.php

type Language = "en" | "tr";

const getReward = (rewardPath: string, language: Language = "en") => {
  const uniqueName = rewardPath.replace("/Lotus/StoreItems", "/Lotus");

  const exports = [
    warframePublicExport.ExportResources,
    warframePublicExport.ExportBoosterPacks,
    warframePublicExport.ExportBoosters,
    warframePublicExport.ExportGear,
    warframePublicExport.ExportWeapons,
    warframePublicExport.ExportWarframes,
    warframePublicExport.ExportSentinels,
    warframePublicExport.ExportRecipes,
    warframePublicExport.ExportUpgrades,
    warframePublicExport.ExportArcanes,
  ];

  const dict =
    language === "tr"
      ? warframePublicExport.dict_tr
      : warframePublicExport.dict_en;

  for (const exportData of exports) {
    const item = exportData[uniqueName];

    if (!item) continue;

    const nameKey = "name" in item ? item.name : "";
    const descKey = "description" in item ? item.description : "";

    return {
      name: dict[nameKey] ?? nameKey,
      desc: dict[descKey as string] ?? descKey,
      icon: "icon" in item ? item.icon : undefined,
    };
  }

  return {
    name: uniqueName.split("/").pop() ?? uniqueName,
    desc: uniqueName,
    icon: undefined,
  };
};

export async function GET() {
  await connection();

  try {
    const response = await globalThis.fetch(
      "https://api.warframe.com/cdn/worldState.php",
      {
        cache: "no-store",
        headers: {
          Accept: "application/json, text/plain, */*",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://www.warframe.com/",
          Origin: "https://www.warframe.com",
        },
      },
    );

    if (!response.ok) {
      const errorDetails = {
        name: "WorldStateFetchError",
        message: `Failed to fetch Warframe WorldState`,
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        timestamp: new Date().toISOString(),
      };

      console.error("[API /data]", errorDetails);

      return NextResponse.json(
        {
          success: false,
          error: {
            code: "WORLDSTATE_FETCH_FAILED",
            message: errorDetails.message,
            status: response.status,
            statusText: response.statusText,
          },
        },
        { status: response.status },
      );
    }

    const raw = await response.text();

    if (!raw.trim()) {
      throw new Error("Warframe WorldState API returned an empty response");
    }

    const data = await WorldState.build(raw, {
      locale: "en",
    });

    const fissure = () => {
      return data.fissures
        .filter(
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
            dayjs().isBefore(dayjs(f.expiry)),
        )
        .map((f) => ({
          id: f.id,
          mission: f.missionType || f.missionTypeKey,
          relic: f.tier || f.tierNum,
          steelPath: f.isHard,
          planet: f.node || f.nodeKey,
          start: dayjs(f.activation).format("YYYY-MM-DD HH:mm"),
          end: dayjs(f.expiry).format("YYYY-MM-DD HH:mm"),
        }));
    };

    const calendar = () => {
      return data.calendar.days.flatMap((day) => {
        const rewards = day.events.filter(
          (event) => event.type === HöllvaniaCalendarRewardType["Big Prize!"],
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

    const duviri = () => {
      return data.duviriCycle.choices.map((c) => ({
        category: c.category,
        choise: c.choices,
      }));
    };

    const teshinReward = () => {
      return {
        reward: data.steelPath.currentReward,
        activation: data.steelPath.activation,
        expiry: data.steelPath.expiry,
        remaining: data.steelPath.remaining,
      };
    };

    const clanRewards = () => {
      const initiative = data.clanWeeklyInitiative;

      if (!initiative) return null;

      return {
        bonusPlanet: initiative.bonusRegion,
        activation: initiative.activation,
        expiry: initiative.expiry,
        rewards: initiative.rewwards.map((r) => {
          const reward = getReward((r as { Reward: string }).Reward, "en");

          return {
            amount: (r as { ItemCount: number }).ItemCount,
            name: reward.name,
            desc: reward.desc,
            icon: reward.icon,
            uniqueName: (r as { Reward: string }).Reward,
          };
        }),
      };
    };

    // (r as { Reward: string }).Reward

    return NextResponse.json(
      {
        message: "Data fetched",
        fissures: fissure(),
        calendar: calendar(),
        duviri: duviri(),
        teshin: teshinReward(),
        clan: clanRewards(),
        cetus: data.cetusCycle,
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

    console.error("[API /data] Error:", details);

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
