import { getItemInfo } from "@/app/util/common";
import { ClanInitiativeRewards } from "warframe-worldstate-parser";

type RewardType = {
  Reward: string;
  ItemCount: number;
  PointThreshold: number;
  RewardClaimed: boolean;
};

export type ClanRewards = {
  bonusPlanet: string;
  activation: Date | undefined;
  expiry: Date | undefined;
  rewards: {
    amount: number;
    name: string;
    desc: string;
    icon?: string;
    uniqueName: string;
  }[];
};

export function parseClan(
  initiative: ClanInitiativeRewards | undefined,
): ClanRewards | null {
  if (!initiative) return null;

  return {
    bonusPlanet: initiative.bonusRegion,
    activation: initiative.activation,
    expiry: initiative.expiry,
    rewards: (initiative.rewwards as RewardType[]).map((reward) => {
      const item = getItemInfo(reward.Reward, "en");

      return {
        amount: reward.ItemCount,
        threshold: reward.PointThreshold,
        claimed: reward.RewardClaimed,
        name: item.name,
        desc: item.desc,
        icon: item.icon,
        uniqueName: reward.Reward,
      };
    }),
  };
}
