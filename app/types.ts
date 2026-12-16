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

export enum HöllvaniaCalendarRewardType {
  "Big Prize!" = "Big Prize!",
  "To Do" = "To Do",
  Override = "Override",
}

export type Fissure = {
  id: string;
  mission: string;
  relic: string | number;
  steelPath: boolean;
  planet: string;
  start: string;
  end: string;
};

export type HöllvaniaCalendar = {
  date: string;
  rewards: {
    type: HöllvaniaCalendarRewardType;
    reward: string;
    uniqueName: string;
  }[];
};

export type DuviriCycle = {
  category: "normal" | "hard";
  choise: string[];
};

export type TeshinReward = {
  reward: {
    name: string;
    cost: number;
  };
  activation: string;
  expiry: string;
  remaining: string;
};

export type ClanRewards = {
  bonusPlanet: string;
  activation: string;
  expiry: string;
  rewards: {
    amount: number;
    name: string;
    desc: string;
    icon?: string;
    uniqueName: string;
  }[];
};

export type CetusCycle = {
  id: string;
  activation: string;
  expiry: string;
  isDay: boolean;
  state: "day" | "night";
  timeLeft: string;
  isCetus: boolean;
};
