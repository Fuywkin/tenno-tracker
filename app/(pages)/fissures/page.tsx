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
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Flame,
  Loader2,
  MapPin,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useData } from "../../hook/useData";
import { formatDuration, getMissionTime } from "../../util/common";
import { RelicTier } from "@/app/types";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type ExtendedRelicTier = RelicTier | "all";

const filters: Array<{
  label: string;
  value: ExtendedRelicTier;
}> = [
  { label: "All", value: "all" },
  { label: "Lith", value: RelicTier.Lith },
  { label: "Meso", value: RelicTier.Meso },
  { label: "Neo", value: RelicTier.Neo },
  { label: "Axi", value: RelicTier.Axi },
  { label: "Omnia", value: RelicTier.Omnia },
];

const Page = () => {
  const { data, isLoading, isError, error, refetch } = useData();

  const [now, setNow] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<ExtendedRelicTier>("all");

  const filteredData = useMemo(() => {
    if (!data) return undefined;

    if (activeFilter === "all") {
      return data.fissures;
    }

    return data.fissures.filter((f) => f.relic === activeFilter);
  }, [activeFilter, data]);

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

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Mission Filters
        </span>
        <ToggleGroup
          value={[activeFilter]}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.length > 0) {
              setActiveFilter(value[0] as ExtendedRelicTier);
            }
          }}
          className="flex flex-wrap justify-start gap-1 rounded-lg border bg-muted/30 p-1"
        >
          {filters.map((filter) => (
            <ToggleGroupItem
              key={filter.value}
              value={filter.value}
              aria-label={filter.label}
              className="h-8 rounded-md px-3 text-xs text-muted-foreground transition-colors
          data-[state=on]:bg-background
          data-[state=on]:text-foreground
          data-[state=on]:shadow-sm
          hover:bg-background/70
          hover:text-foreground"
            >
              {filter.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2 2xl:grid-cols-3">
        {filteredData &&
          [...filteredData]
            .sort((a, b) => Number(b.steelPath) - Number(a.steelPath))
            .map((f) => {
              const missionTime = getMissionTime(f.start, f.end, now);
              const isUrgent =
                !missionTime.expired && missionTime.time < 10 * 60 * 1000;

              return (
                <Card
                  key={f.id}
                  className={cn(
                    "group flex min-w-0 flex-col overflow-hidden transition-colors hover:border-primary/40",
                    f.steelPath && "border-destructive/30",
                  )}
                >
                  <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 pb-3">
                    <div className="min-w-0 space-y-1.5">
                      <h3 className="truncate text-sm font-semibold">
                        {f.mission}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="size-3 shrink-0" />
                        <span className="truncate">{f.planet}</span>
                      </div>
                    </div>

                    <Badge
                      variant={f.steelPath ? "destructive" : "secondary"}
                      className="shrink-0 gap-1 text-[10px]"
                    >
                      {f.steelPath && <Flame className="size-3" />}
                      {f.steelPath ? "Steel Path" : "Normal"}
                    </Badge>
                  </CardHeader>

                  <CardContent className="flex-1 pb-3">
                    <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Sparkles className="size-3.5" />
                        Relic
                      </span>

                      <span className="text-sm font-bold uppercase tracking-wide tabular-nums">
                        {f.relic}
                      </span>
                    </div>
                  </CardContent>

                  <CardFooter className="mt-auto border-t px-4 py-2.5">
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground">
                        {missionTime.label}
                      </span>

                      <span
                        className={cn(
                          "text-sm font-semibold tabular-nums",
                          missionTime.expired
                            ? "text-muted-foreground"
                            : isUrgent
                              ? "text-destructive"
                              : "text-foreground",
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
    </section>
  );
};

export default Page;
