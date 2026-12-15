import { parseCheckId } from "@/checks/parse-check-id";
import { findCheck } from "@/db/checks";
import { getDb } from "@/db/client";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = parseCheckId((await params).id);
  const check = id === undefined ? undefined : await findCheck(getDb(), id);
  if (!check) {
    return Response.json({ error: "CHECK_NOT_FOUND" }, { status: 404 });
  }
  return Response.json(check);
}
