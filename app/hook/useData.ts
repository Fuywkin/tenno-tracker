import { useQuery } from "@tanstack/react-query";
import { CetusCycle } from "warframe-worldstate-parser";
import { HöllvaniaCalendar } from "../lib/warframe/parsers/calendar";
import { ClanRewards } from "../lib/warframe/parsers/clan";
import { DuviriCycle } from "../lib/warframe/parsers/duviri";
import { Fissure } from "../lib/warframe/parsers/fissures";
import { TeshinReward } from "../lib/warframe/parsers/teshin";

type ApiResponse = {
  message: string;
  fissures: Fissure[];
  calendar: HöllvaniaCalendar[];
  duviri: DuviriCycle[];
  teshin: TeshinReward;
  clan: ClanRewards;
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
    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    retry: false,
  });
};
