"use client";

import { ArchimedeaKeyEnum } from "@/app/lib/warframe/parsers/archimedeas";
import { useData } from "@/app/provider/data-provider";
import { getRemainingTime } from "@/app/util/common";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  CalendarDays,
  Clock,
  Crosshair,
  Shield,
  Skull,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

const Page = () => {
  const { data } = useData();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const archimedeas = data?.archimedeas ?? [];

  const formatDate = (date?: Date | string) => {
    if (!date) return "--";

    return new Date(date).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getFactionStyle = (type: ArchimedeaKeyEnum) => {
    if (type === ArchimedeaKeyEnum.CT_LAB) {
      return {
        name: "Murmur",
        accent: "text-violet-500",
        border: "border-violet-500/30",
        background: "bg-violet-500/10",
        badge: "border-violet-500/30 bg-violet-500/10 text-violet-500",
      };
    }

    return {
      name: "Hex",
      accent: "text-rose-500",
      border: "border-rose-500/30",
      background: "bg-rose-500/10",
      badge: "border-rose-500/30 bg-rose-500/10 text-rose-500",
    };
  };

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Deep Archimedea
        </h1>
        <p className="text-sm text-muted-foreground">
          Weekly missions and combat conditions.
        </p>
      </div>

      {archimedeas.length === 0 ? (
        <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed">
          <p className="text-sm text-muted-foreground">No active Archimedea</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
          {archimedeas.map((archimedea) => {
            const theme = getFactionStyle(archimedea.type);

            return (
              <Card
                key={archimedea.type}
                className="min-w-0 gap-0 overflow-hidden py-0"
              >
                {/* Faction Header */}
                <CardHeader className="gap-3 border-b bg-muted/20 px-4 py-4 sm:px-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex size-10 shrink-0 items-center justify-center rounded-lg border ${theme.border} ${theme.background}`}
                      >
                        <Skull className={`size-5 ${theme.accent}`} />
                      </div>

                      <div className="min-w-0">
                        <CardTitle className="text-lg">{theme.name}</CardTitle>
                        <CardDescription className="text-xs">
                          Deep Archimedea
                        </CardDescription>
                      </div>
                    </div>

                    <Badge variant="outline" className={theme.badge}>
                      {theme.name}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <CalendarDays className="size-3.5" />
                      {formatDate(archimedea.activation)}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Clock className="size-3.5" />
                      <span className="font-medium tabular-nums text-foreground">
                        {archimedea.expiry
                          ? getRemainingTime(String(archimedea.expiry), now)
                          : "--"}
                      </span>
                      <span>remaining</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-5 px-4 py-4 sm:px-5">
                  {/* Missions */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold">Missions</h3>
                      <span className="text-xs text-muted-foreground">
                        {archimedea.missions.length} missions
                      </span>
                    </div>

                    <div className="space-y-3">
                      {archimedea.missions.map((mission, index) => (
                        <div
                          key={`${mission.mission}-${index}`}
                          className="rounded-lg border p-3"
                        >
                          {/* Mission name */}
                          <div className="flex items-start gap-2.5">
                            <Crosshair className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium">
                                {mission.mission}
                              </p>
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                {mission.faction}
                              </p>
                            </div>

                            <Badge variant="secondary">{index + 1}</Badge>
                          </div>

                          <Separator className="my-3" />

                          {/* Deviation */}
                          <div className="space-y-1">
                            <p className="text-xs font-medium">
                              {mission.deviation.name}
                            </p>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                              {mission.deviation.description}
                            </p>
                          </div>

                          {/* Risks */}
                          {mission.risks.length > 0 && (
                            <>
                              <Separator className="my-3" />

                              <div className="space-y-1">
                                <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                                  Risks
                                </p>

                                <Accordion multiple className="w-full">
                                  {mission.risks.map((risk, riskIndex) => (
                                    <AccordionItem
                                      key={`${risk.key}-${riskIndex}`}
                                      value={`${risk.key}-${riskIndex}`}
                                      className="last:border-b-0"
                                    >
                                      <AccordionTrigger className="gap-2 py-2 text-left text-xs hover:no-underline">
                                        <span className="flex min-w-0 flex-1 items-center gap-2">
                                          <Shield
                                            className={`size-3.5 shrink-0 ${
                                              risk.isHard
                                                ? "text-amber-500"
                                                : "text-muted-foreground"
                                            }`}
                                          />

                                          <span className="truncate">
                                            {risk.name}
                                          </span>

                                          {risk.isHard && (
                                            <Badge
                                              variant="outline"
                                              className="h-5 shrink-0 border-amber-500/30 bg-amber-500/10 px-1.5 text-[9px] text-amber-500"
                                            >
                                              ELITE
                                            </Badge>
                                          )}
                                        </span>
                                      </AccordionTrigger>

                                      <AccordionContent className="pb-3 pl-5 text-xs leading-relaxed text-muted-foreground">
                                        {risk.description}
                                      </AccordionContent>
                                    </AccordionItem>
                                  ))}
                                </Accordion>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  <Separator />

                  {/* Modifiers */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold">Modifiers</h3>
                      <span className="text-xs text-muted-foreground">
                        {archimedea.modifier.length} modifiers
                      </span>
                    </div>

                    {archimedea.modifier.length > 0 ? (
                      <Accordion multiple className="w-full">
                        {archimedea.modifier.map((modifier, index) => (
                          <AccordionItem
                            key={`${modifier.key}-${index}`}
                            value={`${modifier.key}-${index}`}
                            className="last:border-b-0"
                          >
                            <AccordionTrigger className="gap-2 py-2.5 text-left text-xs hover:no-underline">
                              <span className="flex min-w-0 flex-1 items-center gap-2">
                                <Zap className="size-3.5 shrink-0 text-muted-foreground" />
                                <span className="truncate">
                                  {modifier.name}
                                </span>
                              </span>
                            </AccordionTrigger>

                            <AccordionContent className="pb-3 pl-5 text-xs leading-relaxed text-muted-foreground">
                              {modifier.description}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        No active modifiers.
                      </p>
                    )}
                  </section>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default Page;
