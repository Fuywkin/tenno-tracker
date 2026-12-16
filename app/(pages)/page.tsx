"use client";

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
import {
  AlertCircle,
  Gift,
  Loader2,
  MapPin,
  RefreshCw,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useData } from "../hook/useData";
import { getRemainingTime } from "../util/common";

const Home = () => {
  const { data, isLoading, isError, error, refetch } = useData();

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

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

  return (
    <main className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Current activities and available rewards.
        </p>
      </div>

      {/* Featured Activities */}
      <div className="grid gap-4 w-1/2">
        {/* Teshin */}
        <section className="rounded-xl border bg-card p-4 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-muted p-2">
                <Trophy className="size-4" />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  Teshin&apos;s Steel Path
                </h2>
                <p className="text-xs text-muted-foreground">Weekly offering</p>
              </div>
            </div>
          </div>

          {data.teshin ? (
            <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/40 p-3">
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium">{data.teshin.reward.name}</p>
                <p className="text-xs text-muted-foreground">
                  Available for purchase
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-1.5 rounded-md border bg-background px-3 py-2">
                <span className="text-sm font-semibold tabular-nums">
                  {data.teshin.reward.cost}
                </span>
                <span className="text-xs text-muted-foreground">
                  Steel Essence
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No active offering.</p>
          )}

          {data.teshin && (
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                Remaining: {getRemainingTime(data.teshin.expiry, now)}
              </span>
              <span>
                Expires: {new Date(data.teshin.expiry).toLocaleDateString()}
              </span>
            </div>
          )}
        </section>

        {/* Clan Initiative */}
        <section className="rounded-xl border bg-card p-4 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-muted p-2">
                <Gift className="size-4" />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  Clan Weekly Initiative
                </h2>
                <p className="text-xs text-muted-foreground">Weekly rewards</p>
              </div>
            </div>
          </div>

          {data.clan ? (
            <>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="size-3.5" />
                <span>{data.clan.bonusPlanet}</span>
              </div>

              <div className="space-y-2">
                {data.clan.rewards.map((reward, index) => (
                  <div
                    key={`${reward.uniqueName}-${index}`}
                    className="flex items-center gap-3 rounded-lg bg-muted/40 p-2.5"
                  >
                    {reward.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`https://browse.wf/${reward.icon}`}
                        alt={reward.name}
                        className="size-9 shrink-0 object-contain"
                      />
                    ) : (
                      <div className="size-9 shrink-0 rounded-md bg-muted" />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {reward.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {reward.amount}x
                      </p>
                    </div>

                    <span className="text-xs text-muted-foreground">
                      Reward
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              No active initiative.
            </p>
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;
