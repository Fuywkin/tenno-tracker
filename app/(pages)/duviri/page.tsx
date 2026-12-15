"use client";

import { useData } from "@/app/hook/useData";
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
import { AlertCircle, Loader2, RefreshCw, Sparkles } from "lucide-react";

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
          {data.duviri.reduce((total, item) => total + item.choise.length, 0)}{" "}
          Choices
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        {data.duviri.map((d) => {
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
                  {d.choise.length} Choices
                </Badge>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {d.choise.map((choice, index) => (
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
