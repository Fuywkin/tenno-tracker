"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import {
  AlertCircle,
  ChevronDown,
  Gift,
  Loader2,
  Orbit,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useData } from "./hook/useData";
import { formatDuration, getMissionTime } from "./util/common";

dayjs.extend(relativeTime);

const Home = () => {
  const { data, isLoading, isFetching, isError, error, refetch } = useData();

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (now === null) return null;

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />

        <div className="space-y-1 text-center">
          <p className="text-sm font-medium">Loading Warframe data</p>
          <p className="text-xs text-muted-foreground">
            Fetching the latest world state...
          </p>
        </div>

        <div className="grid w-full max-w-3xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="space-y-3">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="items-center text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="size-6 text-destructive" />
            </div>

            <CardTitle>Failed to load data</CardTitle>

            <CardDescription>
              Warframe World State data could not be retrieved.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="rounded-lg border bg-muted/30 p-3">
              <p className="wrap-break-word text-xs text-muted-foreground">
                {error instanceof Error
                  ? error.message
                  : "An unexpected error occurred."}
              </p>
            </div>
          </CardContent>

          <CardFooter>
            <Button className="w-full" onClick={() => refetch()}>
              <RefreshCw className="mr-2 size-4" />
              Try again
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!data) return null;

  const earthCycleTime = formatDuration(
    getMissionTime(data.cetus.activation, data.cetus.expiry, now).time,
  );

  return (
    <div>
      <header className="flex min-h-14 items-center justify-between gap-4 border-b px-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Orbit className="size-5" />
          </div>

          <div className="space-y-0.5">
            <h1 className="text-sm font-semibold tracking-tight">
              Warframe Tracker
            </h1>
            <p className="text-xs text-muted-foreground">Origin System</p>
          </div>

          <Separator orientation="vertical" className="hidden sm:block" />

          {isFetching && (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <RefreshCw className="size-3 animate-spin" />
              Updating
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-xs font-medium">Cetus Cycle</span>
              <span className="text-[11px] text-muted-foreground">
                {earthCycleTime} remaining
              </span>
            </div>

            <Badge
              variant="outline"
              className={
                data.cetus.isDay
                  ? "border-amber-500/20 bg-amber-500/10 text-amber-500"
                  : "border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
              }
            >
              {data.cetus.isDay ? "Day" : "Night"}
            </Badge>
          </div>

          <Separator orientation="vertical" className="hidden sm:block" />

          <div className="flex flex-col items-end gap-0.5">
            <Badge variant="outline" className="text-xs">
              PC
            </Badge>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-8">
        {/* Fissures */}
        <section className="space-y-4">
          <Collapsible defaultOpen>
            <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-lg text-left hover:bg-muted/20 px-2">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg border bg-muted/50">
                  <Orbit className="size-5 text-primary" />
                </div>

                <div className="space-y-0.5">
                  <h2 className="text-lg font-semibold tracking-tight">
                    Void Fissures
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Active fissure missions
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary">
                  {data?.fissures.length ?? 0} Active
                </Badge>

                <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {[...(data?.fissures ?? [])]
                  .sort((a, b) => Number(b.isHard) - Number(a.isHard))
                  .map((f) => {
                    const missionTime = getMissionTime(f.start, f.end, now);

                    return (
                      <Card
                        key={f.id}
                        className="group flex min-w-0 flex-col overflow-hidden transition-colors hover:border-primary/30"
                      >
                        <CardHeader className="space-y-3 pb-3">
                          <div className="flex items-center justify-between gap-2">
                            <Badge
                              variant={f.isHard ? "destructive" : "secondary"}
                            >
                              {f.isHard ? "Steel Path" : "Normal"}
                            </Badge>
                            <span className="truncate text-xs text-muted-foreground">
                              {f.planet}
                            </span>
                          </div>
                          <div className="space-y-1">
                            <CardTitle className="truncate text-base">
                              {f.missionType || f.missionTypeKey}
                            </CardTitle>
                            <CardDescription>
                              {/* {typeof f.relic === "number"
                                ? `Tier ${f.relic}`
                                : f.relic} */}
                              {f.tier || f.tierNum}
                            </CardDescription>
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1 pb-3">
                          <div className="grid grid-cols-2 gap-3 rounded-lg border bg-muted/30 p-3">
                            <div className="min-w-0 space-y-1">
                              <p className="text-[11px] text-muted-foreground">
                                Starts
                              </p>
                              <p className="truncate text-xs font-medium tabular-nums">
                                {f.start}
                              </p>
                            </div>
                            <div className="min-w-0 space-y-1">
                              <p className="text-[11px] text-muted-foreground">
                                Ends
                              </p>
                              <p className="truncate text-xs font-medium tabular-nums">
                                {f.end}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="mt-auto border-t bg-muted/20 py-3">
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-xs text-muted-foreground">
                              {missionTime.label}
                            </span>
                            <span
                              className={cn(
                                "text-sm font-semibold tabular-nums",
                                missionTime.expired
                                  ? "text-muted-foreground"
                                  : missionTime.time < 10 * 60 * 1000
                                    ? "text-destructive"
                                    : "text-primary",
                              )}
                            >
                              {missionTime.expired
                                ? "Expired"
                                : formatDuration(missionTime.time)}
                            </span>
                          </div>
                        </CardFooter>
                      </Card>
                    );
                  })}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </section>

        {/* Höllvania Calendar */}
        <section className="space-y-4">
          <Collapsible>
            <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-lg text-left hover:bg-muted/20 px-2">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg border bg-muted/50">
                  <Gift className="size-5 text-primary" />
                </div>
                <div className="space-y-0.5">
                  <h2 className="text-lg font-semibold tracking-tight">
                    Höllvania Calendar
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Choose one of the available rewards
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary">
                  {data?.calendar.length ?? 0} Choices
                </Badge>
                <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {data?.calendar.map((group, i) => (
                  <Card
                    key={i}
                    className="flex min-w-0 flex-col overflow-hidden transition-colors hover:border-primary/30"
                  >
                    <CardHeader className="space-y-3 pb-3">
                      <div className="space-y-1">
                        <CardTitle className="text-base">
                          Available Rewards
                        </CardTitle>
                        <CardDescription>
                          {group.rewards.length} available options · Choose one
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-2">
                      {group.rewards.map((reward) => {
                        const isSpecial = ["archon", "booster", "orokin"].some(
                          (keyword) =>
                            reward.reward.toLowerCase().includes(keyword),
                        );

                        return (
                          <div
                            key={reward.uniqueName}
                            className={cn(
                              "flex min-w-0 items-center gap-3 rounded-lg border p-3 transition-colors",
                              isSpecial
                                ? "border-primary/20 bg-primary/10"
                                : "bg-muted/30",
                            )}
                          >
                            <div
                              className={cn(
                                "flex size-9 shrink-0 items-center justify-center rounded-md",
                                isSpecial ? "bg-primary/10" : "bg-muted",
                              )}
                            >
                              <Gift
                                className={cn(
                                  "size-4",
                                  isSpecial
                                    ? "text-primary"
                                    : "text-muted-foreground",
                                )}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p
                                className={cn(
                                  "wrap-break-word text-sm font-medium",
                                  isSpecial && "text-primary",
                                )}
                              >
                                {reward.reward}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Reward option
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                    <CardFooter className="mt-auto border-t bg-muted/20 py-3">
                      <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                        <span>Reward selection</span>
                        <span>{group.rewards.length} options</span>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </section>
      </div>
    </div>
  );
};

export default Home;
