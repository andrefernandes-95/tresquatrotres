import { getClub } from "@/app/utils/club";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

export default async function Home() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");

  if (!host) {
    notFound();
  }

  const hostname = new URL(`http://${host}`).hostname;
  const clubIdentifier = hostname.endsWith(".localhost")
    ? hostname.slice(0, -".localhost".length)
    : hostname;

  const club = await getClub(clubIdentifier);

  if (!club) {
    notFound();
  }

  return (
    <main>
      <h1>{club.name}</h1>
      <p>Welcome</p>
    </main>
  );
}
