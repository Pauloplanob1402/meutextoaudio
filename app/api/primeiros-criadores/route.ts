import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { LEGAL } from "@/lib/legal";
import { forbidden, sameOrigin } from "@/lib/origin";
import { TAMANHOS_CANAL, candidaturaContent, type Candidatura } from "@/lib/primeirosCriadores";

// Candidatura dos primeiros criadores: chega por e-mail em contato@sauim.com.br
// pelo mesmo serviço já usado nos e-mails do site (Brevo, lib/email.ts).
// Nada é guardado em banco; a liberação do plano Criador continua manual.
// Freio simples por instância, como em /api/feedback: 5 envios por minuto por rede.
const hits = new Map<string, number[]>();
function tooMany(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  if (list.length >= 5) { hits.set(key, list); return true; }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 2000) hits.clear();
  return false;
}

const texto = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";

function validar(c: Candidatura): string | null {
  if (c.nome.length < 2) return "Conte seu nome.";
  const contatoOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.contato) || c.contato.replace(/\D/g, "").length >= 10;
  if (!contatoOk) return "Deixe um e-mail válido ou um WhatsApp com DDD.";
  if (c.canal.length < 2) return "Conte o nome ou o link do seu canal.";
  if (!(TAMANHOS_CANAL as readonly string[]).includes(c.tamanho)) return "Escolha o tamanho aproximado do canal.";
  if (c.trava.length < 10) return "Conte, em uma frase, qual é a sua maior trava hoje.";
  if (!c.aceitaContato) return "Marque o aceite de contato para o Sauim poder responder.";
  return null;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(request: Request) {
  if (!sameOrigin(request)) return forbidden();
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Pedido inválido." }, { status: 400 }); }
  if (typeof body.site === "string" && body.site) return NextResponse.json({ ok: true }); // campo-isca

  const candidatura: Candidatura = {
    nome: texto(body.nome, 80),
    contato: texto(body.contato, 120),
    canal: texto(body.canal, 200),
    tamanho: texto(body.tamanho, 60),
    trava: texto(body.trava, 600),
    aceitaContato: body.aceitaContato === true,
    permiteDepoimento: body.permiteDepoimento === true,
  };
  const erro = validar(candidatura);
  if (erro) return NextResponse.json({ error: erro }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
  if (tooMany(ip)) return NextResponse.json({ error: "Muitos envios seguidos. Tente de novo em um minuto." }, { status: 429 });

  const msg = candidaturaContent(candidatura);
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidatura.contato)
    ? { email: candidatura.contato, name: candidatura.nome }
    : undefined;
  const ok = await sendEmail({
    to: LEGAL.email,
    toName: "Sauim",
    subject: msg.subject,
    text: msg.body,
    html: `<pre style="font:15px/1.55 sans-serif;white-space:pre-wrap">${esc(msg.body)}</pre>`,
    replyTo,
  });
  if (!ok) {
    return NextResponse.json(
      { error: "Não foi possível enviar agora. Use uma das opções de e-mail abaixo ou tente de novo em instantes." },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
