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
  CalendarDays,
  Gift,
  Loader2,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useData } from "../../hook/useData";

const Page = () => {
  const { data, isLoading, isError, error, refetch } = useData();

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
    <section className="space-y-4">
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2 2xl:grid-cols-3">
        {data?.calendar.map((group, i) => (
          <Card
            key={`${group.date}-${i}`}
            className="group flex min-w-0 flex-col overflow-hidden transition-all duration-200 hover:border-primary/40 hover:shadow-sm"
          >
            <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 border-b bg-muted/20 pb-3.5">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <CalendarDays className="size-3.5 shrink-0 text-primary" />
                  <span>Calendar Day</span>
                </div>
                <CardTitle className="truncate text-base font-semibold tracking-tight">
                  Available Rewards
                </CardTitle>
              </div>
              <Badge variant="outline" className="shrink-0 tabular-nums">
                {group.rewards.length} Options
              </Badge>
            </CardHeader>
            <CardContent className="flex-1 space-y-2.5">
              {group.rewards.map((reward) => {
                const isSpecial = ["archon", "booster", "orokin"].some(
                  (keyword) => reward.reward.toLowerCase().includes(keyword),
                );

                return (
                  <div
                    key={reward.uniqueName}
                    className={cn(
                      "flex min-w-0 items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors",
                      isSpecial
                        ? "border-primary/30 bg-linear-to-r from-primary/10 via-primary/5 to-transparent"
                        : "border-border/70 bg-muted/30 hover:bg-muted/50",
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-md border",
                          isSpecial
                            ? "border-primary/30 bg-primary/15 text-primary"
                            : "border-border/60 bg-background text-muted-foreground",
                        )}
                      >
                        {isSpecial ? (
                          <Sparkles className="size-4" />
                        ) : (
                          <Gift className="size-4" />
                        )}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p
                          className={cn(
                            "wrap-break-word text-sm font-medium leading-snug",
                            isSpecial && "font-semibold text-primary",
                          )}
                        >
                          {reward.reward}
                        </p>
                        <p className="truncate text-[11px] capitalize text-muted-foreground">
                          {reward.type}
                        </p>
                      </div>
                    </div>
                    {isSpecial && (
                      <Badge
                        variant="secondary"
                        className="shrink-0 bg-primary/15 text-[10px] font-medium text-primary hover:bg-primary/15"
                      >
                        Highlight
                      </Badge>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Page;
