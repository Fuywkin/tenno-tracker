import { useQuery } from "@tanstack/react-query";
import { CetusCycle } from "warframe-worldstate-parser";
import { ArchonHunt } from "../lib/warframe/parsers/archon";
import { BarokiTeer } from "../lib/warframe/parsers/baroki";
import { HöllvaniaCalendar } from "../lib/warframe/parsers/calendar";
import { ClanRewards } from "../lib/warframe/parsers/clan";
import { DuviriCycle } from "../lib/warframe/parsers/duviri";
import { Fissure } from "../lib/warframe/parsers/fissures";
import { TeshinReward } from "../lib/warframe/parsers/teshin";
import { Archimedeas } from "../lib/warframe/parsers/archimedeas";

type ApiResponse = {
  message: string;
  fissures: Fissure[];
  calendar: HöllvaniaCalendar[];
  duviri: DuviriCycle[];
  teshin: TeshinReward;
  clan: ClanRewards;
  archon: ArchonHunt;
  archimedeas: Archimedeas[];
  baroki: BarokiTeer;
  cetus: CetusCycle;
};

export const useFetchData = () => {
  return useQuery({
    queryKey: ["data"],
    queryFn: async (): Promise<ApiResponse> => {
      const res = await fetch("/api/data");
      if (!res.ok) throw new Error("Failed to fetch data");
      return res.json();
    },
    staleTime: 15_000,
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: false,
  });
};
