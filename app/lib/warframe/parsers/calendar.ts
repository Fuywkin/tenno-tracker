import { getItemInfo } from "@/app/util/common";
import { Calendar, DayEvent } from "warframe-worldstate-parser";

export enum HöllvaniaCalendarRewardType {
  "Big Prize!" = "Big Prize!",
  "To Do" = "To Do",
  Override = "Override",
}

export type HöllvaniaCalendar = {
  date: string;
  rewards: {
    type: HöllvaniaCalendarRewardType;
    reward?: string;
    icon?: string;
  }[];
};

export function parseCalendar(calendar: Calendar): HöllvaniaCalendar[] {
  return calendar.days.flatMap((day) => {
    const rewards = day.events.filter(
      (event: DayEvent) =>
        event.type === HöllvaniaCalendarRewardType["Big Prize!"],
    );

    if (!rewards.length) return [];

    return [
      {
        date: day.date,
        rewards: rewards.map((reward) => ({
          type: reward.type as HöllvaniaCalendarRewardType,
          reward: reward.reward,
          icon: reward.uniqueName
            ? getItemInfo(reward.uniqueName, "en").icon
            : undefined,
        })),
      },
    ];
  });
}
