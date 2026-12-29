export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Automatische statuswaarschuwingen zijn bewust uitgeschakeld.
// Ook achtergebleven externe cron-aanroepen mogen Neon niet wakker maken.
export async function GET() {
  return Response.json({ checked: 0, sent: 0, thresholdMinutes: 90, disabled: true });
}
