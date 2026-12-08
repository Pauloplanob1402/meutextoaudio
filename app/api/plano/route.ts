import { NextResponse } from "next/server";
import { getAccount } from "@/lib/entitlements";

// Diz ao navegador qual é o plano de quem está logado, só para liberar ou travar as vozes na tela.
// Também diz se há alguém logado (sim ou não), para o topo mostrar "Entrar" ou "Assinar". Não devolve e-mail nem dados da assinatura. Quem não está logado, ou se algo falhar, é tratado como Grátis.
export async function GET() {
  let plan: "free" | "pro" = "free";
  let logged = false;
  try {
    const a = await getAccount();
    plan = a?.plan ?? "free";
    logged = !!a;
  } catch {
    plan = "free";
    logged = false;
  }
  return NextResponse.json({ plan, logged }, { headers: { "Cache-Control": "private, no-store" } });
}
