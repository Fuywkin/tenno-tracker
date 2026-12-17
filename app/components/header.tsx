"use client";

import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { useData } from "../provider/data-provider";
import { formatDuration, getMissionTime } from "../util/common";

const Header = () => {
  const { data, isFetching } = useData();

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isDay = data?.cetus.isDay;

  const earthCycleTime =
    data && now !== null
      ? formatDuration(
          getMissionTime(
            String(data.cetus.activation),
            String(data.cetus.expiry),
            now,
          ).time,
        )
      : null;

  return (
    <header className="sticky top-0 z-50 flex min-h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-md">
      <div className="flex items-center gap-3">
        {/* <div className="hidden items-center gap-5 sm:flex"> */}
        <div className="flex items-center gap-5">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium">Cetus Cycle</span>

            {earthCycleTime ? (
              <span className="text-[11px] text-muted-foreground">
                {earthCycleTime} remaining
              </span>
            ) : (
              <Skeleton className="h-3 w-24" />
            )}
          </div>
          {isDay !== undefined ? (
            <Badge
              variant="outline"
              className={
                isDay
                  ? "border-amber-500/20 bg-amber-500/10 text-amber-500"
                  : "border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
              }
            >
              {isDay ? "Day" : "Night"}
            </Badge>
          ) : (
            <Skeleton className="h-5 w-14 rounded-full" />
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isFetching && (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <RefreshCw className="size-3 animate-spin" />
            Updating
          </span>
        )}

        <Badge variant="outline" className="text-xs">
          PC
        </Badge>
      </div>
    </header>
  );
};

export default Header;
