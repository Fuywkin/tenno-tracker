import { Sortie } from "warframe-worldstate-parser";

const ARCHON_REWARDS: Record<string, string> = {
  "Archon Boreal": "Azure Archon Shard or Tauforged Azure Archon Shard",
  "Archon Amar": "Crimson Archon Shard or Tauforged Crimson Archon Shard",
  "Archon Nira": "Amber Archon Shard or Tauforged Amber Archon Shard",
};

export type ArchonHunt = {
  boss: string;
  activation: Date | undefined;
  expiry: Date | undefined;
  rewardPool: string;
  missions: {
    mission: string;
    node: string;
  }[];
};

export function parseArchon(archonHunt: Sortie): ArchonHunt {
  return {
    boss: archonHunt.boss,
    activation: archonHunt.activation,
    expiry: archonHunt.expiry,
    rewardPool: ARCHON_REWARDS[archonHunt.boss] ?? "Reward Not Found",
    missions: archonHunt.missions.map((mission) => ({
      mission: mission.type || mission.typeKey,
      node: mission.node || mission.nodeKey,
    })),
  };
}
