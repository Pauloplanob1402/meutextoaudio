"use client";
// Aviso de acolhimento quando um texto livre mostra sinal sério de sofrimento (mesma regra do Destravar, lib/destravar.ts).
// O texto escrito é apagado pela ferramenta que mostra este aviso e nada é salvo.
export default function Cuidado({ onVoltar }: { onVoltar: () => void }) {
  return (
    <div className="tool" role="alert">
      <h2 style={{ fontSize: 26 }}>O que você escreveu importa mais do que qualquer vídeo.</h2>
      <p style={{ marginTop: 12 }}>Obrigado por ter dito isso. Se você está pensando em se machucar ou sente que não quer mais viver, fale agora com uma pessoa de confiança ou com quem está preparado para ouvir.</p>
      <p style={{ marginTop: 12 }}><b>No Brasil, o CVV atende 24 horas pelo telefone 188</b> (a ligação é gratuita) e também por chat, em <a className="link" href="https://www.cvv.org.br" target="_blank" rel="noopener noreferrer">cvv.org.br</a>. Se houver risco imediato, ligue para o SAMU, no 192.</p>
      <p className="note" style={{ marginTop: 12 }}>O Sauim apagou o que você escreveu nesta tela e não guardou nada. O vídeo pode esperar.</p>
      <p style={{ marginTop: 20 }}><button className="btn ghost" type="button" onClick={onVoltar}>Voltar</button></p>
    </div>
  );
}
