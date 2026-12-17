"use client";

import {
  Clock,
  Crosshair,
  Gift,
  MapPin,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useData } from "../provider/data-provider";
import { getRemainingTime } from "../util/common";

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

  return (
    <main className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Current activities and available rewards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="grid gap-4">
          {/* Teshin */}
          <section className="h-fit space-y-4 rounded-xl border bg-card p-4">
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

            {data?.teshin ? (
              <>
                <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/40 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {data.teshin.reward.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Available for purchase
                    </p>
                  </div>
                  <div className="shrink-0 rounded-md border bg-background px-3 py-2 text-right">
                    <p className="text-sm font-semibold tabular-nums">
                      {data.teshin.reward.cost}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Steel Essence
                    </p>
                  </div>
                </div>

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    Remaining:{" "}
                    {getRemainingTime(String(data.teshin.expiry), now)}
                  </span>
                  <span>
                    {new Date(data.teshin.expiry).toLocaleDateString()}
                  </span>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                No active offering.
              </p>
            )}
          </section>

          {/* Clan Initiative */}
          <section className="h-fit space-y-4 rounded-xl border bg-card p-4">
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

            {data?.clan ? (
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

                {data.clan.expiry && (
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Remaining</span>
                    <span>
                      {getRemainingTime(String(data.clan.expiry), now)}
                    </span>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                No active initiative.
              </p>
            )}
          </section>
        </div>

        {/* Archon Hunt */}
        <section className="h-fit space-y-4 rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-muted p-2">
              <Crosshair className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Archon Hunt</h2>
              <p className="text-xs text-muted-foreground">Weekly mission</p>
            </div>
          </div>

          {data?.archon ? (
            <>
              <div className="rounded-lg bg-muted/40 p-3">
                <p className="text-xs text-muted-foreground">Current Archon</p>
                <p className="mt-1 text-lg font-semibold">{data.archon.boss}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Reward Pool
                </p>
                <div className="flex items-center gap-2 rounded-lg border p-2.5">
                  <Gift className="size-4 shrink-0 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {data.archon.rewardPool}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Missions
                </p>

                {data.archon.missions.map((mission, index) => (
                  <div
                    key={`${mission.node}-${index}`}
                    className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2"
                  >
                    <span className="text-sm font-medium">
                      {mission.mission}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {mission.node}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  Remaining
                </span>
                <span>
                  {data.archon.expiry
                    ? getRemainingTime(String(data.archon.expiry), now)
                    : "--"}
                </span>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              No active Archon Hunt.
            </p>
          )}
        </section>

        {/* Baro Ki'Teer */}
        <section className="h-fit space-y-4 rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-muted p-2">
              <ShoppingBag className="size-4" />
            </div>

            <div>
              <h2 className="text-sm font-semibold">Baro Ki&apos;Teer</h2>
              <p className="text-xs text-muted-foreground">Void Trader</p>
            </div>
          </div>

          {data?.baroki ? (
            <>
              <div className="space-y-2 rounded-lg bg-muted/40 p-3">
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {data.baroki.location}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5" />
                    Remaining
                  </span>
                  <span>
                    {data.baroki.expiry
                      ? getRemainingTime(String(data.baroki.expiry), now)
                      : "--"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">
                  Inventory
                </p>
                <span className="text-xs text-muted-foreground">
                  {data.baroki.inventory.length} items
                </span>
              </div>

              {data.baroki.inventory.length > 0 ? (
                <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                  {data.baroki.inventory.map((item) => (
                    <div
                      key={item.uniqueName}
                      className="flex items-center justify-between gap-3 rounded-lg bg-muted/40 p-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {item.item}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {item.ducats} Ducats
                        </p>
                      </div>

                      <div className="shrink-0 rounded-md border bg-background px-2.5 py-1.5 text-right">
                        <p className="text-sm font-semibold tabular-nums">
                          {item.credits.toLocaleString()}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          Credits
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed p-5 text-center">
                  <ShoppingBag className="mx-auto mb-2 size-5 text-muted-foreground" />
                  <p className="text-sm font-medium">No inventory available</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Baro&apos;s inventory hasn&apos;t been added yet.
                  </p>
                </div>
              )}

              {data.baroki.activation && (
                <p className="text-xs text-muted-foreground">
                  Arrived:{" "}
                  {new Date(data.baroki.activation).toLocaleDateString()}
                </p>
              )}
            </>
          ) : (
            <div className="rounded-lg bg-muted/40 p-4 text-center">
              <p className="text-sm font-medium">Baro is away</p>
              <p className="mt-1 text-xs text-muted-foreground">
                The Void Trader is not currently available.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Page;
