import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Lista de espera. Guarda o pedido na tabela `waitlist` do Supabase (ver supabase/waitlist.sql)
 * através da REST API, sem dependências. Sem SUPABASE_URL / SUPABASE_ANON_KEY, responde 503.
 */
export async function POST(req: Request) {
  let body: { email?: unknown; organization?: unknown; sector?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const organization = typeof body.organization === "string" ? body.organization.trim().slice(0, 200) : "";
  const sector = typeof body.sector === "string" ? body.sector.trim().slice(0, 100) : "";

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Indique um email válido." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json(
      { error: "A lista de espera ainda não está ativa. Tente novamente mais tarde." },
      { status: 503 },
    );
  }

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/waitlist`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ email, organization: organization || null, sector: sector || null }),
  });

  // 409: o email já está na lista — para o visitante, o resultado é o mesmo.
  if (!res.ok && res.status !== 409) {
    console.error("waitlist insert failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Não foi possível enviar o pedido. Tente novamente." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
