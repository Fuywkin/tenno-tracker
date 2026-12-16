import { SteelPathOfferings } from "warframe-worldstate-parser";

export type TeshinReward = {
  reward: {
    name: string;
    cost: number;
  };
  activation: Date;
  expiry: Date;
  remaining: string;
};

export function parseTeshin(steelPath: SteelPathOfferings): TeshinReward {
  return {
    reward: steelPath.currentReward,
    activation: steelPath.activation,
    expiry: steelPath.expiry,
    remaining: steelPath.remaining,
  };
}
