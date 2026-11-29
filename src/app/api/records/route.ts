import { NextResponse } from "next/server";
import { listRecords, saveRecord } from "@/lib/db/records";
import { checkSave } from "@/lib/notes/edit-draft";
import { CLASS_STUDENTS } from "@/lib/register/class";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ records: listRecords() });
  } catch {
    return NextResponse.json({ error: "read_failed" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "not_ready" }, { status: 400 });
  }
  const checked = checkSave(body, CLASS_STUDENTS);
  if (!checked.ok) {
    return NextResponse.json({ error: checked.error }, { status: 409 });
  }
  try {
    const saved = saveRecord(checked.draft);
    return NextResponse.json({ ok: true, id: saved.id });
  } catch {
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }
}
