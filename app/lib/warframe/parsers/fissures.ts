import dayjs from "dayjs";
import { Fissure as FissureRaw } from "warframe-worldstate-parser";

export enum RelicTier {
  Lith = "Lith",
  Meso = "Meso",
  Neo = "Neo",
  Axi = "Axi",
  Requiem = "Requiem",
  Omnia = "Omnia",
}

export enum MissionType {
  Defense = "Defense",
  Survival = "Survival",
  "Void Cascade" = "Void Cascade",
}

export type Fissure = {
  id: string | undefined;
  mission: string;
  relic: string | number;
  steelPath: boolean;
  planet: string;
  start: string;
  end: string;
};

export function parseFissures(fissures: FissureRaw[]): Fissure[] {
  const allowedTiers = [
    RelicTier.Lith,
    RelicTier.Meso,
    RelicTier.Neo,
    RelicTier.Axi,
    RelicTier.Omnia,
  ];

  const allowedMissions = [
    MissionType.Survival,
    MissionType.Defense,
    MissionType["Void Cascade"],
  ];

  return fissures
    .filter((f) => {
      const mission = f.missionType || f.missionTypeKey;

      return (
        allowedTiers.includes(f.tier as RelicTier) &&
        allowedMissions.includes(mission as MissionType) &&
        !f.isStorm &&
        dayjs().isBefore(dayjs(f.expiry))
      );
    })
    .map((f) => ({
      id: f.id,
      mission: f.missionType || f.missionTypeKey,
      relic: f.tier || f.tierNum,
      steelPath: f.isHard,
      planet: f.node || f.nodeKey,
      start: dayjs(f.activation).format("YYYY-MM-DD HH:mm"),
      end: dayjs(f.expiry).format("YYYY-MM-DD HH:mm"),
    }));
}
