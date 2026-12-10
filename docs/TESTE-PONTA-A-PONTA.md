# Teste de ponta a ponta do Sauim (antes dos convites)

Roteiro para o Paulo testar como um convidado de verdade, no celular e no
computador. Marque cada item só depois de testar. Nada aqui foi dado como
testado sem acontecer.

## Já verificado por código/build

- [x] Amostra da voz Cadu pré-gravada toca sem baixar o modelo da voz
      (`/api/amostra-cadu`, MP3 de 84 KB, cerca de 10 segundos).
- [x] Candidatura de primeiros criadores envia por e-mail com confirmação na
      tela e reserva pelo e-mail da pessoa se o envio falhar.
- [x] Eventos do funil instrumentados sem dado pessoal (`lib/medicao.ts`).
- [x] Typecheck e build de produção passando.

## Depende de teste manual do Paulo

### Celular real
- [ ] Android real: abrir a home, ouvir a amostra, gerar um áudio curto.
- [ ] iPhone real: abrir a home, ouvir a amostra, gerar um áudio curto.
- [ ] Download da voz em Wi-Fi: tempo e mensagens claras.
- [ ] Download da voz em rede móvel: aviso de tamanho aparece antes e dá
      para desistir sem travar.
- [ ] Topo do site em tela pequena: menu, Entrar e Começar grátis legíveis.

### Conta e pagamento
- [ ] Cadastro novo e login de volta.
- [ ] Assinatura no Pix: pagar, plano Criador libera, e-mail chega.
- [ ] Assinatura no cartão: pagar, plano Criador libera, e-mail chega.
- [ ] Cancelamento mensal no cartão e anual no cartão, conferindo o acesso
      até quando cada um vale.
- [ ] Reembolso dentro de 7 dias, do pedido ao dinheiro de volta.

### Primeiros criadores
- [ ] Enviar candidatura de teste e confirmar chegada em
      contato@sauim.com.br.
- [ ] Responder a candidatura dentro do prazo prometido (até 2 dias úteis).
- [ ] Liberar manualmente o plano Criador de um escolhido e conferir que as
      vozes e ferramentas pagas abrem para ele.
- [ ] Combinar como marcar o fim dos 60 dias e o envio da condição de
      fundador antes do fim.

### Medição
- [ ] Ativar o Web Analytics na Vercel (projeto meutextoaudio → Analytics →
      Enable).
- [ ] Navegar no site e conferir pageviews no painel.
- [ ] Tocar a amostra, gerar áudio, abrir paywall e enviar candidatura de
      teste; conferir os eventos no painel. Se os eventos personalizados não
      aparecerem, verificar se o plano da Vercel exige Pro para eles.

## Se algo travar

Anote aparelho, navegador, rede e o passo exato. Corrigir trava de convidado
vale mais que ferramenta nova nesta fase.
