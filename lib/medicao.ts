import { track } from "@vercel/analytics";

// Medição do funil com o Vercel Web Analytics.
//
// Regra de privacidade: aqui só entram nomes de eventos e propriedades
// mínimas e não pessoais (origem do clique, período do plano, slug da
// ferramenta, voz escolhida). Nunca envie texto digitado, roteiro, nome,
// e-mail, canal ou qualquer dado pessoal. O texto em áudio continua sendo
// gerado no aparelho da pessoa e nunca passa por aqui.
type Propriedades = Record<string, string | number | boolean>;

export function medir(evento: string, propriedades?: Propriedades) {
  try {
    track(evento, propriedades);
  } catch {
    // Medição nunca pode quebrar a experiência de quem está usando o Sauim.
  }
}
