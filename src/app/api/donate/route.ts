import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const genTrx = () =>
  Array.from({ length: 10 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join("");

export async function POST(req: Request) {
  let body: { amount?: unknown; donorName?: unknown };
  try { body = await req.json(); }
  catch { return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 }); }

  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount < 10 || amount > 1_000_000) {
    return NextResponse.json({ ok: false, error: "Enter an amount between ৳10 and ৳10,00,000." }, { status: 400 });
  }
  const donorName = typeof body.donorName === "string" ? body.donorName.trim().slice(0, 80) : "";

  for (let attempt = 0; attempt < 2; attempt++) {
    const trxId = genTrx();
    const { error } = await supabaseAdmin.from("contributions").insert({
      donor_name: donorName || null,
      amount,
      method: "bkash",
      trx_id: trxId,
    });
    if (!error) return NextResponse.json({ ok: true, trxId, amount });
    if (error.code !== "23505") // 23505 = unique_violation; anything else is a real failure
      return NextResponse.json({ ok: false, error: "Could not record contribution." }, { status: 500 });
  }
  return NextResponse.json({ ok: false, error: "Please try again." }, { status: 500 });
}