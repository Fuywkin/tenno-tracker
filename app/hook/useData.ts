import { useQuery } from "@tanstack/react-query";
import { HöllvaniaCalendar } from "../types";

type ApiResponse = {
  message: string;
  fissures: {
    id: string;
    mission: string;
    relic: string | number;
    steelPath: boolean;
    planet: string;
    start: string;
    end: string;
  }[];
  calendar: {
    date: string;
    rewards: {
      type: HöllvaniaCalendar;
      reward: string;
      uniqueName: string;
    }[];
  }[];
  cetus: {
    id: string;
    activation: string;
    expiry: string;
    isDay: boolean;
    state: "day" | "night";
    timeLeft: string;
    isCetus: boolean
  };
};

export const useData = () => {
  return useQuery({
    queryKey: ["fissure"],
    queryFn: async (): Promise<ApiResponse> => {
      const res = await fetch("/api/fissure");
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
