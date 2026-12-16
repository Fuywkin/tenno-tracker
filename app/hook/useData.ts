import { useQuery } from "@tanstack/react-query";
import {
  CetusCycle,
  ClanRewards,
  DuviriCycle,
  Fissure,
  HöllvaniaCalendar,
  TeshinReward,
} from "../types";

type ApiResponse = {
  message: string;
  fissures: Fissure[];
  calendar: HöllvaniaCalendar[];
  duviri: DuviriCycle[];
  teshin: TeshinReward;
  clan: ClanRewards;
  cetus: CetusCycle;
};

export const useData = () => {
  return useQuery({
    queryKey: ["data"],
    queryFn: async (): Promise<ApiResponse> => {
      const res = await fetch("/api/data");
      if (!res.ok) throw new Error("Failed to fetch data");
      const json = await res.json();
      return json;
    },
    staleTime: 15_000,
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: false,
  });
};
