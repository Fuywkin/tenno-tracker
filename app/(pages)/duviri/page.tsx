"use client";

import { useData } from "@/app/provider/data-provider";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

const Page = () => {
  const { data } = useData();

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Duviri Experience
          </h2>
          <p className="text-sm text-muted-foreground">
            Available weapon and Warframe choices
          </p>
        </div>

        <Badge variant="secondary">
          {data?.duviri.reduce((total, item) => total + item.choices.length, 0)}{" "}
          Choices
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        {data?.duviri.map((d) => {
          const isHard = d.category === "hard";

          return (
            <Card
              key={d.category}
              className={cn(
                "min-w-0 overflow-hidden transition-colors hover:border-primary/40",
                isHard && "border-destructive/30",
              )}
            >
              <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-lg border",
                      isHard
                        ? "border-destructive/20 bg-destructive/10"
                        : "border-primary/20 bg-primary/10",
                    )}
                  >
                    <Sparkles
                      className={cn(
                        "size-5",
                        isHard ? "text-destructive" : "text-primary",
                      )}
                    />
                  </div>

                  <div className="space-y-0.5">
                    <CardTitle className="text-base capitalize">
                      {d.category} Path
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {isHard ? "Steel Path difficulty" : "Normal difficulty"}
                    </CardDescription>
                  </div>
                </div>

                <Badge variant={isHard ? "destructive" : "secondary"}>
                  {d.choices.length} Choices
                </Badge>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {d.choices.map((choice, index) => (
                    <div
                      key={`${choice}-${index}`}
                      className="flex min-w-0 items-center gap-2 rounded-md border bg-muted/30 px-3 py-2.5"
                    >
                      <span
                        className={cn(
                          "size-1.5 shrink-0 rounded-full",
                          isHard ? "bg-destructive" : "bg-primary",
                        )}
                      />
                      <span className="truncate text-sm font-medium">
                        {choice}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default Page;
