import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import warframePublicExport from "warframe-public-export-plus";

dayjs.extend(relativeTime);

export function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    days > 0 ? `${days}d` : null,
    `${String(hours).padStart(2, "0")}h`,
    `${String(minutes).padStart(2, "0")}m`,
    `${String(seconds).padStart(2, "0")}s`,
  ]
    .filter(Boolean)
    .join(" ");
}

export function getMissionTime(start: string, end: string, now: number) {
  const startTime = dayjs(start).valueOf();
  const endTime = dayjs(end).valueOf();

  if (now < startTime) {
    return {
      label: "Starts in",
      time: startTime - now,
      expired: false,
    };
  }

  if (now < endTime) {
    return {
      label: "Ends in",
      time: endTime - now,
      expired: false,
    };
  }

  return {
    label: "Expired",
    time: 0,
    expired: true,
  };
}

export const getRemainingTime = (expiry: string, now: number | null) => {
  if (now === null) return "--";

  const expiryTime = dayjs(expiry).valueOf();

  if (!Number.isFinite(expiryTime)) return "--";

  if (now >= expiryTime) return "Expired";

  return formatDuration(expiryTime - now);
};

type Language = "en" | "tr";
export const getItemInfo = (rewardPath: string, language: Language = "en") => {
  const uniqueName = rewardPath.replace("/Lotus/StoreItems", "/Lotus");

  const exports = [
    warframePublicExport.ExportResources,
    warframePublicExport.ExportBoosterPacks,
    warframePublicExport.ExportBoosters,
    warframePublicExport.ExportGear,
    warframePublicExport.ExportWeapons,
    warframePublicExport.ExportWarframes,
    warframePublicExport.ExportSentinels,
    warframePublicExport.ExportRecipes,
    warframePublicExport.ExportUpgrades,
    warframePublicExport.ExportArcanes,
  ];

  const dict =
    language === "tr"
      ? warframePublicExport.dict_tr
      : warframePublicExport.dict_en;

  for (const exportData of exports) {
    const item = exportData[uniqueName];

    if (!item) continue;

    const nameKey = "name" in item ? item.name : "";
    const descKey = "description" in item ? item.description : "";

    return {
      name: dict[nameKey] ?? nameKey,
      desc: dict[descKey as string] ?? descKey,
      icon: "icon" in item ? item.icon : undefined,
    };
  }

  return {
    name: uniqueName.split("/").pop() ?? uniqueName,
    desc: uniqueName,
    icon: undefined,
  };
};
