import {
  fetchWorldState,
  WorldStateFetchError,
} from "@/app/lib/warframe/fetch-worldstate";
import { parseWorldState } from "@/app/lib/warframe/parse-worldstate";
import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();

  try {
    const raw = await fetchWorldState();
    const data = await parseWorldState(raw);

    return NextResponse.json(
      {
        success: true,
        message: "Data fetched",
        ...data,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    console.error("[API /data]", error);

    if (error instanceof WorldStateFetchError) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "WORLDSTATE_FETCH_FAILED",
            message: error.message,
            status: error.status,
            statusText: error.statusText,
          },
        },
        { status: error.status ?? 500 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "WORLDSTATE_PARSE_FAILED",
          message: error instanceof Error ? error.message : "Unknown error",
        },
      },
      { status: 500 },
    );
  }
}
