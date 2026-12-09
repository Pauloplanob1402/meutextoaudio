// Chaves para ligar e desligar recursos sem apagar código.
//
// MINHA_VOZ_ATIVA: a ferramenta "Minha voz (beta)" (gravar a própria voz e gerar áudio com ela).
// Desligada em 09/12/2026 (decisão do Paulo): a qualidade da gravação feita no celular não estava à altura do Sauim.
// Desligada, ela some da lista de ferramentas, do contador, do Texto em áudio, de /talentos e dos termos, e o endereço
// /ferramentas/minha-voz-beta volta para /ferramentas. O código (components/tools/MyVoice.tsx, lib/cloneVoice.ts, lib/pocketTts)
// continua no projeto. Para religar: troque para true e apague o redirecionamento de "minha-voz-beta" em next.config.ts.
export const MINHA_VOZ_ATIVA = false;
