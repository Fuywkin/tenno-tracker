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
  activation: string;
  expiry: string;
  node: string;
  nodeKey: string;
  enemy: string;
  enemyKey: string;
  missionType: string;
  missionTypeKey: string;
  tier: string;
  tierNum: number;
  isStorm: boolean;
  isHard: boolean;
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

export type CetusCycle = {
  id: string;
  activation: string;
  expiry: string;
  isDay: boolean;
  state: "day" | "night";
  timeLeft: string;
  isCetus: boolean;
};
