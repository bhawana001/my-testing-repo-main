// Rates API: today's savings rates (APY) for the open-account page.
//
// DEMO ONLY: there is no real rates backend behind this route. To show what a slow
// backend does to a PR check, it answers after 90 s during the first 10 minutes of
// every 20 (UTC minutes :00-:09, :20-:29, :40-:49) and at once the rest of the time.
// The PR's code is the same in both cases; only the "backend" timing changes.

const SLOW_MS = 90_000;

const RATES = {
  hysa: "4.34%",
  savings: "3.10%",
  mma: "4.00%",
};

function ratesBackendIsSlow(now = new Date()) {
  return Math.floor(now.getUTCMinutes() / 10) % 2 === 0;
}

export const dynamic = "force-dynamic";

export async function GET() {
  if (ratesBackendIsSlow()) {
    await new Promise((resolve) => setTimeout(resolve, SLOW_MS));
  }
  return Response.json({ rates: RATES, asOf: new Date().toISOString() });
}
