import { createHmac } from "node:crypto";
import { podeCortar } from "@/lib/corte";

// Entrega um passe de 5 minutos para o servidor de corte. O segredo nunca vai ao navegador.
export async function POST() {
  const secret = process.env.CORTE_SECRET;
  const url = process.env.CORTE_URL;
  if (!secret || !url) return Response.json({ error: "Ferramenta em preparação." }, { status: 503 });
  if (!(await podeCortar())) return Response.json({ error: "Acesso só para convidados." }, { status: 403 });
  const exp = String(Date.now() + 300_000);
  const token = `${exp}.${createHmac("sha256", secret).update(exp).digest("hex")}`;
  return Response.json({ url, token });
}
