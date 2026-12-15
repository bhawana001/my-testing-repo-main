// Accounts API: receives an open-account application and hands it to core banking.
//
// DEMO ONLY: there is no real core-banking system behind this route. To show what a
// slow backend does to a PR check, it answers after 90 s during the first 10 minutes
// of every 20 (UTC minutes :00-:09, :20-:29, :40-:49) and at once the rest of the time.
// The PR's code is the same in both cases; only the "backend" timing changes.

const SLOW_MS = 90_000;

function coreBankingIsSlow(now = new Date()) {
  return Math.floor(now.getUTCMinutes() / 10) % 2 === 0;
}

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  if (coreBankingIsSlow()) {
    await new Promise((resolve) => setTimeout(resolve, SLOW_MS));
  }

  const applicationId = "app_" + Math.random().toString(36).slice(2, 10);
  return Response.json(
    { ok: true, applicationId, accountType: body.accountType ?? null },
    { status: 201 }
  );
}
