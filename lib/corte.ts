import { getAccount } from "@/lib/entitlements";

// Teste fechado: só os e-mails de CORTE_EMAILS (separados por vírgula). Sem a variável, ninguém entra.
export async function podeCortar() {
  const lista = (process.env.CORTE_EMAILS ?? "").toLowerCase().split(",").map((e) => e.trim()).filter(Boolean);
  const email = (await getAccount())?.email.toLowerCase();
  return Boolean(email && lista.includes(email));
}
