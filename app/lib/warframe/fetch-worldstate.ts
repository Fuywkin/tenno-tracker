const WORLD_STATE_URL = "https://api.warframe.com/cdn/worldState.php";

export class WorldStateFetchError extends Error {
  constructor(
    message: string,
    public status?: number,
    public statusText?: string,
  ) {
    super(message);
    this.name = "WorldStateFetchError";
  }
}

export async function fetchWorldState(): Promise<string> {
  const response = await fetch(WORLD_STATE_URL, {
    cache: "no-store",
    headers: {
      Accept: "application/json, text/plain, */*",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      Referer: "https://www.warframe.com/",
      Origin: "https://www.warframe.com",
    },
  });

  if (!response.ok) {
    throw new WorldStateFetchError(
      "Failed to fetch Warframe WorldState",
      response.status,
      response.statusText,
    );
  }

  const raw = await response.text();

  if (!raw.trim()) {
    throw new WorldStateFetchError(
      "Warframe WorldState API returned an empty response",
    );
  }

  return raw;
}
