import { Club } from "@/app/models/club";

export async function getClub(hostname: string): Promise<Club | null> {
  const apiUrl = process.env.API_URL ?? `http://localhost:4000`;

  const url = new URL(`/clubs/by-domain`, apiUrl);
  url.searchParams.set("hostname", hostname);

  const response = await fetch(url, { cache: "no-store" });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Could not load club");
  }

  return response.json();
}
