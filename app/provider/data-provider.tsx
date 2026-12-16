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
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { createContext, useContext } from "react";
import { useFetchData } from "../hook/useData";

const DataContext = createContext<ReturnType<typeof useFetchData> | null>(null);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const dataQuery = useFetchData();

  if (dataQuery.isLoading) {
    return (
      <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4">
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

  if (dataQuery.isError) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center p-4">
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
                {dataQuery.error instanceof Error
                  ? dataQuery.error.message
                  : "An unexpected error occurred."}
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={() => dataQuery.refetch()}>
              <RefreshCw className="mr-2 size-4" />
              Try again
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <DataContext.Provider value={dataQuery}>{children}</DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error("useDataContext must be used inside DataProvider");
  }

  return context;
};
