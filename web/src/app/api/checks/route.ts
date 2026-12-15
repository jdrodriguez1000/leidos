import { isValidNote } from "@/checks/validate-note";
import { countChecks, saveCheck } from "@/db/checks";
import { getDb } from "@/db/client";

export const runtime = "nodejs";

export async function GET() {
  return Response.json({ count: await countChecks(getDb()) });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "INVALID_NOTE" }, { status: 400 });
  }
  const note = (body as { note?: unknown } | null)?.note;
  if (!isValidNote(note)) {
    return Response.json({ error: "INVALID_NOTE" }, { status: 400 });
  }
  return Response.json(await saveCheck(getDb(), note), { status: 201 });
}
