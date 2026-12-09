// Etapa 7: regras simples. O Sauim procura SINAIS no texto; quem decide é o criador.
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const PARADAS = new Set("para pela pelo com sem sobre entre depois antes porque como mais menos muito muita isso essa esse esta este ainda tambem quando onde qual fazer voce voces video videos canal aqui agora".split(" "));
export const chaves = (t: string) => [...new Set(t.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4 && !PARADAS.has(norm(w))))];
export const aparece = (p: string, t: string) => norm(t).includes(norm(p).slice(0, 5));
// só formas de pedido: "tenho 100 inscritos" não conta como chamada
const CHAMADAS: [string, RegExp][] = [
  ["Se inscrever", /\binscrev\w+|\bassine o canal/], ["Curtir", /\bcurt(a|ir|am)\b|\blike\b|\bjoinha\b/],
  ["Comentar", /\bcoment(e|em|ar)\b|\bnos comentarios\b/], ["Compartilhar", /\bcompartilh(e|a|em|ar)\b|\b(mande|envie) (este|esse) video/],
  ["Ativar o sininho", /\bsininho\b|\b(ative|ativa) (o sino|as notificac)/], ["Acessar um link", /\blink\b|\bclique\b|\bacesse\b|\bbaixe\b/],
  ["Ver outro vídeo", /\bproximo video\b|\bassista\b/], ["Seguir em outra rede", /\b(me )?siga\b/],
];
export const contarChamadas = (t: string) => CHAMADAS.filter(([, re]) => re.test(norm(t))).map(([n]) => n);
export const temPromessa = (t: string) => /voce vai|vai (aprender|descobrir|saber|ver|entender)|neste video|nesse video|vou (te )?(mostrar|ensinar|explicar)|te mostr/.test(norm(t));
export const lerNumero = (s: string) => Number(s.replace(/\D/g, "")) || 0;
