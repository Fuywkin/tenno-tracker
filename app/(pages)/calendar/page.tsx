/* eslint-disable @next/next/no-img-element */
"use client";

import { useData } from "@/app/provider/data-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CalendarDays, Gift } from "lucide-react";

const Page = () => {
  const { data } = useData();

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
              {group.rewards.map((reward, i) => {
                const isSpecial = ["archon", "booster", "orokin"].some(
                  (keyword) => reward.reward?.toLowerCase().includes(keyword),
                );

                return (
                  <div
                    key={i}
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
                        {reward.icon ? (
                          <img
                            src={`https://browse.wf/${reward.icon}`}
                            alt={reward.reward}
                            className="size-9 shrink-0 object-contain"
                          />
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
