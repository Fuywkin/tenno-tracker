import { VoidTrader, VoidTraderItem } from "warframe-worldstate-parser";

export type BarokiTeer = {
  activation: Date | undefined;
  expiry: Date | undefined;
  location: string;
  inventory: VoidTraderItem[];
};

export function parseBaroki(baroki: VoidTrader[]): BarokiTeer | undefined {
  const b = baroki.find((b) => b.character === "Baro Ki'Teer");

  if (!b) return undefined;

  return {
    activation: b.activation,
    expiry: b.expiry,
    location: b.location,
    inventory: b.inventory,
  };
}
