import { Archimedea } from "warframe-worldstate-parser";

export enum ArchimedeaKeyEnum {
  CT_LAB = "Murmur",
  CT_HEX = "Hex",
}

export const ArchimedeaKey: Record<string, ArchimedeaKeyEnum> = {
  "C T_ L A B": ArchimedeaKeyEnum.CT_LAB,
  "C T_ H E X": ArchimedeaKeyEnum.CT_HEX,
};

export type Archimedeas = {
  activation: Date | undefined;
  expiry: Date | undefined;
  type: ArchimedeaKeyEnum;
  missions: {
    faction: string;
    mission: string;
    deviation: {
      key: string;
      name: string;
      description: string;
    };
    risks: {
      key: string;
      name: string;
      description: string;
      isHard: boolean;
    }[];
  }[];
  modifier: { key: string; name: string; description: string }[];
};

export function parseArchimedeas(archimedeas: Archimedea[]): Archimedeas[] {
  return archimedeas.map((a) => {
    return {
      activation: a.activation,
      expiry: a.expiry,
      type: ArchimedeaKey[a.type] || ArchimedeaKey[a.typeKey],
      missions: a.missions.map((m) => {
        return {
          faction: m.faction || m.factionKey,
          mission: m.missionType || m.missionTypeKey,
          deviation: m.deviation,
          risks: m.risks,
        };
      }),
      modifier: a.personalModifiers,
    };
  });
}
