# Ideias para o Sauim

**Missão: tornar o Sauim a maior e a melhor plataforma do mundo para criadores de conteúdo.**

Este arquivo deve ser LIDO sempre, antes de propor ou fazer qualquer mudança no site.
Quem trabalha no projeto (o Paulo, o Claude ou qualquer pessoa da equipe) acrescenta ideias aqui e atualiza o estado delas.

## MAPA DE ETAPAS (retomar sempre daqui)

Regra do Paulo (09/12/2026): o trabalho é feito por etapas e cada etapa é registrada AQUI, para continuar sempre de onde parou, sem perder nada.
Como usar: (1) no começo da sessão, achar a primeira etapa que não está [FEITA] e continuar por ela; (2) ANTES de começar uma etapa, marcar [EM ANDAMENTO] com a data; (3) ao terminar, marcar [FEITA] com a data, os arquivos tocados, como testar e o que sobrou; (4) se a sessão parar no meio, a linha [EM ANDAMENTO] diz o ponto exato e quais arquivos já foram mexidos. Nunca apagar uma etapa: só mudar o status.

| # | Etapa | Status | Notas |
|---|---|---|---|
| 1 | Home com 4 portas + trilha da Porta 1 | [FEITA 09/12/2026] | `components/Portas.tsx`, `lib/trilhas.ts`, `/comecar/<trilha>` |
| 2 | Destravar (Porta 3) + campo `free` | [FEITA 09/12/2026] | `components/tools/Unblock.tsx`, `lib/destravar.ts` |
| 3 | Mapa do Sauim em 5 categorias (`/mapa`) | [FEITA 09/12/2026] | `lib/mapa.ts` (cada ferramenta em UMA categoria; soma confere com `lib/tools.ts`: 1 + 8 + 16 + 14 + 5 = 44), `app/mapa/page.tsx` (5 cartões com `<details>`, sem JavaScript), estilos `.mp-*` no fim de `app/refino.css`, link "Ver o mapa" em `components/Portas.tsx`. Como testar: abrir `/mapa`, tocar em cada cartão. Sobrou: nada |
| 4 | Novidades na home (máx. 3 itens) | [FEITA 09/12/2026] | `lib/novidades.ts` (corta em 3 por código; para divulgar algo, acrescentar uma linha com a data), `components/Novidades.tsx`, uma linha em `app/page.tsx` depois das Portas. Hoje: Destravar, Texto arrumado para a voz, Livro de colorir (nº de páginas calculado). Como testar: home, seção "Novidades no Sauim". Sobrou: nada |
| 5 | "Voltar à trilha" dentro das ferramentas | [FEITA 09/12/2026] | `components/VoltarTrilha.tsx` (lê `?de=<trilha>`; só aparece quem veio de uma trilha), `components/TrilhaPassos.tsx` (`comTrilha` acrescenta `?de=`), `app/ferramentas/[slug]/page.tsx`. Não vale para o passo do Texto em áudio (fica na home). Como testar: `/comecar/travo-na-hora` e abrir o 1º passo. Sobrou: nada |
| 6 | Diário do vídeo (1 minuto) + Trilha dos 100 vídeos | [FEITA 09/12/2026] | `components/tools/VideoDiary.tsx`, `components/tools/Path100.tsx`, `components/tools/Cuidado.tsx` (aviso CVV compartilhado), `lib/diario.ts` (padrões, mensagens, blocos), 2 linhas em `lib/tools.ts` (grupo Planejar), `lib/mapa.ts` (os dois vão para "Acompanhar resultados"), `components/tools/ToolView.tsx`, `lib/novidades.ts`, `lib/trilhas.ts` (Diário como extra do passo "Painel do vídeo"). Como testar: `/ferramentas/trilha-dos-100` e `/ferramentas/diario-do-video` (exigem plano Criador). Sobrou: nada |
| 7 | Calculadora de inscritos, Chamada final (CTA) e melhorias de roteiro (gancho de 15 s, início-meio-fim, ponte de confiança, teste de ideia) | [FEITA 09/12/2026] | `lib/roteiro.ts`, `components/tools/{CallToAction,SubsCalc,Etapa7}.tsx`; blocos nas 4 ferramentas de roteiro e ideias |
| 8 | Diagnóstico do canal (Porta 2) | [FEITA 09/12/2026] | `lib/diagnosticoCanal.ts`, `components/tools/ChannelCheck.tsx`; 1º passo da trilha `canal-nao-cresce` |
| 9a | Auditoria da página do canal | [FEITA 09/12/2026] | `components/tools/ChannelAudit.tsx` |
| 9b | Números do canal: retenção e velocidade de lançamento | [FEITA 09/12/2026] | `lib/numeros.ts`, `components/tools/{Retention,LaunchSpeed}.tsx`; pendente: ligar ao .srt e ver exportação do Studio |
| 9c | Imagem: miniatura congruente e organizador de playlists | [FEITA 09/12/2026] | `lib/playlists.ts`, `components/tools/{Playlists,ChannelStyle}.tsx`, `Thumbnail.tsx` |
| 10 | Pendências de teste do Paulo (celular real, Mercado Pago, legenda automática, limite grátis) | [AGUARDANDO PAULO] | ver "Fila atual" |

**Detalhes da etapa em andamento**
- Nenhuma etapa em andamento. **Próxima: etapa 10** (testes do Paulo; aguardando ele). Antes de começar, marcar [EM ANDAMENTO] e anotar aqui os arquivos mexidos.

## Foco do MVP (09/12/2026)

Proposta: levar do primeiro vídeo ao canal no ar, sem se perder. É uma aposta de produto, ainda sem dados de usuários.

1. **[feito 09/12/2026, falta testar] Caminho do primeiro vídeo grátis:** `free: true` em `ideias-de-video`, `gerador-de-titulos` e `checklist-de-publicacao`.
2. **[feito, falta testar] "Continue de onde parou"** na home (`components/Continuar.tsx`).
3. **Etapa 10 e teste no celular** das telas novas.
4. **Observar 5 iniciantes** fazendo o primeiro vídeo pelo Sauim, sem ajuda, e anotar onde param.
5. **Congelado até haver esse retorno:** ferramentas novas, estúdio de voz, Mentor de Autores e itens em análise.

## O que falta fazer (LEIA SEMPRE, TODA SESSÃO)

Quem constrói as ferramentas (a IA ou uma pessoa) deve, no começo de toda sessão:
1. Ler esta seção inteira e dizer ao Paulo o que falta e qual é o próximo passo que recomenda.
2. Conferir a "Regra de ouro" abaixo e o `PADROES.md` antes de mexer em qualquer coisa.
3. Ao terminar um trabalho, atualizar esta seção: marcar o que foi feito (com a data), acrescentar o que apareceu e reordenar a fila.
4. Entregar em um zip e dizer o que mudou, o que não foi tocado e como testar.

Fila atual (atualizada em 09/12/2026, depois da Trilha dos 100 e do Diário do vídeo), em ordem:
1. [aguardando teste do Paulo] Geração em segundo plano e Pacote de publicação, entregues em 26/11/2026. Guia: `docs/TESTAR-NOVIDADES.md`.
2. [a conferir] Limite do plano grátis (10.000 caracteres por mês, com contador visível): confirmar se já está no código e como se comporta.
3. [aguardando medição do Paulo] Protótipo da Legenda automática, entregue em 26/11/2026: página escondida `/prototipos/legenda` para medir tempo e qualidade em português. Guia: `docs/TESTAR-LEGENDA-AUTOMATICA.md`. Depois das medições, decidir o modelo, os limites e se vira ferramenta pública.
4. Estúdio de voz.
5. Mentor de Autores, fase 1 (`docs/MENTOR-DE-EBOOKS.md`).
6. [feito em 09/12/2026, falta testar no ar] Posicionamento do Sauim sem a Minha voz aplicado na home, nos planos, na FAQ, no seletor de vozes e no e-mail de boas-vindas.
7. [feito em 09/12/2026, falta testar no ar] Etapas 1 a 9 do mapa de etapas. O restante do backlog fica congelado (ver "Foco do MVP").

Histórico do que já foi feito:
- 09/12/2026: **Etapa 6 feita: Trilha dos 100 vídeos e Diário do vídeo** (duas ferramentas novas do grupo Planejar, categoria do mapa "Acompanhar resultados", plano Criador; contador 46 com o Texto em áudio, e o mapa soma 1 + 8 + 16 + 14 + 7). **Trilha dos 100:** grade de 100 quadrados, botão "Saiu mais um!" com nome opcional, "Desfazer o último", mensagem a cada 5 vídeos (cinco, dez e seguintes, cem), meta por bloco de 10 com 5 sugestões e campo livre, metas dos blocos anteriores, e botão para trazer os vídeos do "Saiu um!" (só leitura, sem alterar o Saiu um!); passa de 100 sem quebrar. **Diário:** 3 perguntas em 1 minuto (nome do vídeo opcional), lista dos 10 mais recentes, remover, copiar tudo; a cada 10 registros pede UMA habilidade para treinar; com 10 ou mais registros mostra as palavras que se repetem em pelo menos 3 registros (nunca inventa número, sempre com o aviso "pode ser acaso"); menos de 10 mostra quantos faltam. Os dois usam `temSinalSerio()` do Destravar: com sinal sério, o texto é apagado, aparece o CVV e nada é salvo. Dados só no aparelho (`trilha-100`, `diario-do-video`). Testado: `tsc`, `next build`, Chromium 390 px com plano Criador simulado: a trava continua para quem não assina; 5 vídeos, mensagem do selo, meta, desfazer, persistência após recarregar, CVV sem salvar; diário com 10 registros, padrões, habilidade, CVV sem salvar; mapa e Novidades corretos; 0 erros de página. NÃO testado: iPhone e Android reais, leitor de tela, e o botão "Trazer do Saiu um!" (não havia dados do Saiu um! no teste). Decisão sua: as duas ficam no plano Criador (como as outras ferramentas de apoio); para liberar, acrescentar `free: true` na linha da ferramenta em `lib/tools.ts`. As Novidades da home agora mostram: Trilha e Diário, Destravar, Texto arrumado para a voz (o livro de colorir saiu da lista por ser o mais antigo; continua com o próprio cartão na home).
- 09/12/2026: **Etapas 3, 4 e 5 feitas: Mapa do Sauim, Novidades e "Voltar à trilha"** (e criado o "MAPA DE ETAPAS" no topo deste arquivo, com a regra no `CLAUDE.md`). **Mapa** (`/mapa`): 5 categorias em cartões que abrem (Destravar em destaque, Ideias e planejamento, Roteiro e voz, Imagem e publicação, Acompanhar resultados); o Texto em áudio entra em "Roteiro e voz"; os números saem de `lib/tools.ts` e o teste confere que cada ferramenta está em uma categoria só (44 no total). **Novidades** na home, logo depois das portas: no máximo 3 cartões, os mais recentes primeiro, só com o que já está no ar. **Voltar à trilha:** quem abre uma ferramenta pela trilha vê o atalho no topo. Testado: `tsc`, `next build`, Chromium em 390 px (5 cartões, contagens, lista aberta, 3 novidades, link do mapa na home, atalho da trilha, 0 erros de página). NÃO testado: iPhone e Android reais; o ajuste final de CSS (rótulo "Bom para começar" abaixo do título no celular) passou só pelo build, sem nova captura. O contador não mudou (44).
- 09/12/2026: **Destravar (nova ferramenta, Porta 3) e `free: true`.** Uma única ferramenta guiada em 5 etapas (`/ferramentas/destravar`, `components/tools/Unblock.tsx`, dados e regras em `lib/destravar.ts`): (1) **nomear** o pensamento e confirmar a categoria (medo do julgamento, perfeccionismo, falta de ideia, comparação, cansaço; o Sauim só sugere pelas palavras, a pessoa confirma); (2) **desmontar** em 4 perguntas (fato ou opinião, 100% de certeza, o que acontece quando acredita, como seria sem) e uma frase alternativa editável; (3) **provas** (até 3, adicionadas ao cofre do aparelho, `destravar-provas`); (4) **âncora** (visualização de 3 minutos com cronômetro opcional e o comentário imaginado, `destravar-ancora`); (5) **primeiro passo** (cronômetro de 60 s, 3 modelos de abertura com o aviso de só usar se o vídeo cumprir, conferência de 3 itens feita pela própria pessoa, roteiro de 3 frases com copiar e link para o teleprompter). **Cuidados implementados:** não é terapia; o "Choque de realidade" virou um texto acolhedor e verdadeiro por categoria; **cansaço** abre uma tela de pausa (descansar hoje ou só 60 segundos); todo texto livre passa por `temSinalSerio()`: se aparecer sinal sério de sofrimento, o fluxo para, os campos são apagados, aparece o CVV (188, 24 horas, cvv.org.br) e o SAMU (192) e **nada é salvo**; o texto do pensamento nunca vai para o armazenamento do aparelho (só provas, âncora e a escolha de recomeço). Nada é enviado a servidor. **Trilha da Porta 3** agora começa pelo Destravar. **Mudança de arquitetura:** `lib/tools.ts` ganhou o campo `free` (ferramenta sem a trava do plano Criador); `app/ferramentas/[slug]/page.tsx` só aplica o `PlanGate` quando `free` não está marcado; `resolvePasso` em `lib/trilhas.ts` lê o `free`; novo grupo `destravar` (em `GROUP_LABEL` e na etapa "Feito" de `lib/brand.ts`). **DECISÃO DO PAULO (reversível):** o Destravar foi liberado de graça, porque quem trava é justamente quem ainda não vai assinar; para voltar ao plano Criador, apague `free: true` da linha `destravar` em `lib/tools.ts`. O contador subiu sozinho (43 ferramentas e 44 com o Texto em áudio, calculado de `lib/tools.ts`). Testado: `tsc`, `next build`, Chromium (celular 390 px): fluxo completo, categoria sugerida, frase alternativa, provas e âncora salvas, caminho de sofrimento (CVV na tela e nada salvo), ferramenta aberta sem trava de plano, 0 erros de página; detector de sinais em 16 frases (8 de sofrimento, 8 normais, sem falso positivo nem falha). NÃO testado: aparência no iPhone e Android reais e leitor de tela. Limite conhecido: o detector é por palavras e não pega todo jeito de dizer; ele é uma rede de segurança, não um diagnóstico. Texto das telas ainda precisa da sua leitura (voz "sem esforço" e tom humano).
- 09/12/2026: **Posicionamento aprovado e home com 4 portas** (decisão do Paulo: opção 1 como título e opção 3 como provas; portas logo abaixo do Texto em áudio). **Home:** o título "Comece pequeno. Cresça gigante." e o mascote ficam como estão; o subtítulo virou "Do primeiro vídeo ao canal no ar, sem se perder: receba roteiro, título, narração e plano da semana em um só lugar."; três provas abaixo dos botões (grátis para começar, sem cadastro e sem cartão, o texto não sai do aparelho); nova seção "Por onde começar?" (`components/Portas.tsx`) com 4 cartões, o primeiro em destaque como "Recomendado para começar", e o link discreto "Ver todas as ferramentas"; plano Criador com a frase "Do primeiro vídeo à publicação". **Trilhas:** `lib/trilhas.ts` (dados das 4 trilhas, 4 passos cada, só com ferramentas que já existem), página `/comecar/<trilha>` (`app/comecar/[porta]/page.tsx`) e `components/TrilhaPassos.tsx` (barra de progresso, "Comece por aqui" no primeiro passo ainda não feito, "Já fiz este passo" salvo só no aparelho, aviso do plano Criador só para quem não assina). Trilhas: `primeiro-video`, `canal-nao-cresce`, `travo-na-hora`, `ja-gravo`. **Voz:** o site deixou de chamar as vozes de "naturais" (agora "mais elaboradas") na home, no seletor do Texto em áudio, no Áudio em lote e no e-mail de boas-vindas, e a FAQ ganhou "Como é a qualidade da voz?" com uma resposta honesta (vozes sintéticas, ótimas para rascunho e vídeo simples; para voz ultra-realista, um serviço especializado soa mais humano). **Metadata:** descrição do site com o novo posicionamento (mantidos "texto em áudio" e "criadores de YouTube" para o Google). Testado em Node: todos os passos das 4 trilhas apontam para ferramentas que existem, e há 4 portas (limite de 5). NÃO testado: `next build` e a aparência no celular. NÃO feito ainda: mapa com categorias, seção "Novidades", ferramenta Destravar, Diagnóstico do canal e ligar a navegação "voltar à trilha" dentro das ferramentas. **Atenção (decisão de negócio do Paulo):** quase todos os passos das trilhas fazem parte do plano Criador (só a narração é grátis), então um iniciante grátis chega logo ao aviso de plano; a trilha diz isso com clareza. Se o Paulo quiser que a Porta 1 seja experimentável de graça, é preciso liberar de graça as ferramentas "bom para começar" ou parte delas. O contador segue em 42.
- 09/12/2026: **Limpador de roteiro ligado ao Texto em áudio** (pedido do Paulo, para a voz soar melhor). Agora há uma caixa marcada por padrão, "Arrumar o texto para a voz", logo abaixo do campo de texto: números, valores em reais, porcentagens, horas, abreviações (vc, tb, Dr.), links e símbolos são lidos do jeito que se fala, e um "Ver como a voz vai ler" mostra o resultado. **A legenda (Pacote do vídeo) continua com o texto que a pessoa escreveu**: só o áudio usa a versão arrumada, e a divisão em trechos e os tempos não mudam. Se o texto arrumado ficar maior que o limite da voz, o trecho é dividido de novo. A escolha fica salva no aparelho e dá para desligar. Arquivos: `lib/tts.ts` (`parseScript` ganhou o parâmetro opcional `prep` e o campo `spoken`; sem `prep` nada muda), `components/Tool.tsx`, `app/refino.css`; o código de arrumação continua em `lib/sistema2.ts` (`cleanForSpeech`). Testado em Node com um roteiro de exemplo (mesmo número de trechos, legenda idêntica, texto longo dividido). NÃO testado: `next build` e a voz no navegador. Ainda NÃO ligado em Áudio em lote e Vídeo narrado; ligar depois se o Paulo gostar.
- 09/12/2026: **Minha voz (beta) desligada** (decisão do Paulo: a gravação feita no celular não tinha a qualidade do Sauim). Foi feito por uma chave, sem apagar código: `MINHA_VOZ_ATIVA = false` em `lib/flags.ts`. Efeitos: a ferramenta sai de `lib/tools.ts` (o contador desce 1 sozinho: o site passa a mostrar 42 ferramentas, 1 principal + 41 extras), some de /talentos e dos cartões beta, o endereço `/ferramentas/minha-voz-beta` redireciona para `/ferramentas` (temporário, em `next.config.ts`), a opção "Minha voz" sai da lista de vozes do Texto em áudio e quem tinha uma gravação salva tem a gravação e as preferências apagadas do aparelho; os Termos e a Política de Privacidade deixam de citar a Minha voz. NÃO foram tocados: login, cobrança, webhook, e-mails, vozes normais e limites. Para religar: `MINHA_VOZ_ATIVA = true` e apagar o redirecionamento. **Pendente (Paulo):** versões antigas guardavam uma cópia da gravação na conta (tabela `public.minha_voz`, bloco 6 de `supabase/schema.sql`); conferir se há linhas e, se houver, apagá-las (`select count(*) from public.minha_voz;` e depois `delete from public.minha_voz;`). Textos de e-mail, redes sociais e o plano no Mercado Pago que citem a Minha voz precisam ser revistos à mão. NÃO testado: `next build`.
- 09/12/2026: **Material de organização do Paulo registrado (nenhum código alterado).** Foram revisados 4 documentos: a arquitetura de telas (portas, trilhas, mapa, novidades) e 40 ideias de ferramentas (15 do Tube Ritual, 12 da Fórmula do YouTube e 13 de Destravamento). Cruzadas com as 43 ferramentas existentes, ficaram 20 itens (12 novas, 7 melhorias, 2 descartadas por ora). Registrados também 2 livros conferidos na internet em `BIBLIOTECA.md` e as sugestões da IA de 08/12. Contador segue 43.
- 08/12/2026: **Botão "Colar texto"** (celular e computador) ao lado do campo de texto do Texto em áudio, da Minha voz, do Áudio em lote e do Vídeo narrado (`PasteButton` em `components/tools/ui.tsx`). Lê a área de transferência, coloca o texto no cursor (ou no fim; se o campo está vazio, só cola) e respeita o limite de caracteres da ferramenta. Se o navegador não permitir a leitura, mostra como colar à mão (segurar no campo e tocar em Colar, ou Ctrl + V). Pendente: testar no iPhone (o Safari mostra um balão "Colar" que a pessoa precisa tocar) e no Firefox. Se o Paulo quiser, o botão entra também nas outras ferramentas com campo de texto.
- 08/12/2026: **"Melhor qualidade" liberada no celular, em modo econômico** (pedido do Paulo; substitui a trava "só no computador" do item abaixo). `lib/pocketTts` ganhou a opção `lean` (ligada só no celular, em `lib/cloneVoice.ts`): 1 fio de execução, otimização `basic` sem reservas extras de memória, pedaços do modelo liberados depois de copiados, e o codificador da voz é liberado ANTES de abrir os 4 modelos grandes (antes os 5 ficavam abertos juntos, e o pico de memória derrubava a aba). Se mesmo assim a página recarregar no meio do preparo, a "Melhor qualidade" fica travada naquele celular e aparece "Tentar de novo". No computador nada muda. NÃO testado em aparelho nem com `next build` (sem rede aqui): não dá para garantir que a 24 camadas caiba em todo celular; o modelo "menor" continua sendo a "Rápida". Pendente: o Paulo testar em iPhone e Android e anotar quais aguentam.
- 08/12/2026: **Minha voz: "Melhor qualidade" no celular + Entrar/Assinar no topo.** (1) A "Melhor qualidade" (24 camadas) usa mais memória do que o celular aguenta: o navegador fechava a aba logo depois de preparar a voz, a página recarregava e o botão de gerar nunca ficava ativo (a "Rápida" funciona). Agora, no celular (inclui iPad), só a "Rápida" é usada: o botão da "Melhor qualidade" fica desativado com o aviso "só no computador", e quem já tinha a "Melhor qualidade" salva volta sozinho para a "Rápida" (`allowedQuality` em `lib/cloneVoice.ts`, vale também no Texto em áudio). Se a página recarregar no meio do preparo (também no computador), a próxima visita avisa e volta para a "Rápida" (marca `minha-voz-preparando`). (2) Topo: quem NÃO entrou vê "Entrar" e, no celular, "Assinar"; no computador, "Entrar" e "Começar grátis". Quem entrou sem plano vê "Assinar" no celular; quem assina segue vendo "Plano Criador ativo ✓". `/api/plano` agora também diz `logged` (só sim/não); `lib/usePlan.ts` ganhou `useAuth()`. Nas ferramentas do plano Criador, quem não entrou vê "Entrar ou criar conta" e "Assinar o plano Criador" (`components/PlanGate.tsx`). NÃO testado: `next build` e o aparelho de verdade (a causa da queda é pela memória, deduzida do sintoma; não foi possível rodar o modelo aqui). Pendente: conferir no iPhone e no Android.
- 02/12/2026: **Renomeada a ferramenta "Criador de miniatura" para "Gerar minha thumbnail"** (pedido do Paulo). O nome vem de um único lugar, o campo `title` em `lib/tools.ts`, e aparece sozinho no cartão da lista, no título da página, na aba do navegador e em "Veja também". O endereço continua `/ferramentas/miniatura` e o grupo continua "Miniaturas e imagens", ao lado do Redimensionador de imagem. Também ajustados o texto de descrição de `/ferramentas` e três comentários de código. O contador de ferramentas não muda. NÃO testado: `next build`.
- 02/12/2026: **Menu do topo em uma linha e Criador de miniatura refeito** (o contador de ferramentas não muda: a miniatura já existia). (1) Menu: Meu e-book e Colorir grátis passaram para um item "Mais" (`components/NavMore.tsx`, fecha ao clicar fora ou com Esc); Nossa história saiu do topo e segue no rodapé; a faixa azul já divulga o colorir. Testado em Chromium: altura do topo igual (65 px) em 1280, 1100, 900 e 700 px. (2) Miniatura: 6 modelos (imagem à direita, de fundo, texto no centro, corte na diagonal, faixa embaixo, só texto), campos título, headline e nome do canal, 16 fundos próprios gerados por código (`public/miniaturas/fundos/`, script em `scripts/miniaturas/gerar-fundos.py`, sem licença de terceiros), envio de imagem própria, sugestões em `lib/miniaturaBanco.ts` (títulos curtos e headlines em fórmula com [colchetes], por 5 tipos; nomes de canal por 6 nichos). Saída JPG 1280x720 sempre abaixo de 2 MB (baixa a qualidade sozinho se precisar). Testado: `tsc` nos arquivos novos, 6 modelos renderizados em Chromium, download de JPG (104 KB). NÃO testado: `next build` completo e a fonte Bricolage (o teste usou a fonte reserva). Pendente: o Paulo enviar fotos livres de verdade (Unsplash, Pexels ou próprias) para entrar no banco; as 14 fotos de páginas de caderno enviadas em 02/12 NÃO servem de fundo (texto, sombra e recortes de revistas).
- 30/11/2026: **Refino da interface (limpa, leve, mobile-first)**. /talentos refeita em cartões (título curto, uma frase, um botão, cartões das ferramentas em teste com "Testar" e "Quero ajudar", 3 cartões "Faça parte" e o formulário); botões de e-mail simplificados (principal + Gmail, Outlook e Copiar texto) e convite curto no pé das ferramentas beta; home com a lista de extras recolhida (6 + "Ver todas as 42"), 18.037 px para 11.925 px no celular; textos mais curtos no bloco do e-book, em "Um nome com dois sentidos" e no lead de /ferramentas; `app/refino.css` (só aditivo). Testado em navegador de verdade (Chromium sem tela): 48 de 48 combinações de página e largura sem estouro nem erro, e cliques dos fluxos novos. Pendente de decisão do Paulo: trocar o hero da home pelo da estrutura pedida (hoje a home segue com o Texto em áudio no topo). Guia: `docs/TESTAR-REFINO-INTERFACE.md`.
- 30/11/2026: **Voz "sem esforço" no site** (regra do Paulo, agora no `PADROES.md`): o texto deve fazer a pessoa sentir que só clica um ou dois botões ou preenche e o Sauim faz o resto. Reescritos: o curto e a introdução das 43 ferramentas (`lib/tools.ts`), o bloco da home do Meu e-book ("Você escreve. O Sauim faz o e-book."), o botão e as mensagens do Meu e-book ("Mandar para o meu e-book", "Pronto, já está no seu e-book!") e os "guardar" visíveis no Banco de ideias ("Adicionar"), Gerador de títulos ("Favoritar", "Seus favoritos") e Gerador de descrição ("mantém o sobre"). Base: `BIBLIOTECA.md`. NÃO alterados (precisam de decisão do Paulo): páginas legais, Nossa história, planos e preços, missões do Desafio de 30 dias, textos de erro e títulos das ferramentas. Testado: `tsc`, build e a tela em jsdom.
- 28/11/2026: **Meu e-book em destaque + pacote para publicar**. (1) Destaque no nível do Texto em áudio: pílula no menu, bloco `components/EbookCta.tsx` na home, cartão "Principal" na home e em /ferramentas (campo `main` em `lib/tools.ts`; contadores `MAINS` e `EXTRAS` em `lib/brand.ts`); `/ferramentas/meu-ebook?exemplo=1` abre o exemplo. (2) "Pronto para publicar": lista de conferência e o botão "Baixar pacote para publicar (.zip)" com EPUB (capa dentro, descrição e palavras-chave nos metadados), capa PNG 1600 x 2560, Word e `ficha-do-livro.txt`. EPUB com capa validado no epubcheck (0 erros, 0 avisos). (3) Decisão do Paulo: o site NÃO cita lojas nem marcas (nada de Amazon, Google Livros etc.): só "lojas e plataformas de e-books". Pendente de decisão dele: a ferramenta segue no plano Criador (PlanGate); avaliar deixar guardar e organizar para todos e cobrar só o pacote para publicar.
- 28/11/2026: **Meu e-book: botão "Ver um exemplo"**. 10 textos de demonstração (`lib/ebookExemplo.ts`) em modo separado, só na memória da tela (não grava nada nem mistura com o livro real). Decisão do Paulo: NENHUM e-book pronto e nenhum autor fixo no site; o autor sai com o nome da conta de quem está logado (nome do Google) ou o que a pessoa digitar, e o resto fica em branco para preencher. Atalho "Usar o nome da minha conta" no campo do autor. Testado em jsdom (exemplo não vaza para o livro real, sair do exemplo volta ao livro, download com o autor digitado). NÃO testado: o nome vindo da conta logada (precisa de login real).
- 28/11/2026: **Nova ferramenta "Meu e-book" (beta)**, grupo "Do texto ao livro" (a contagem de ferramentas sobe sozinha, calculada de `lib/tools.ts`): gaveta de conteúdos com o botão "Guardar no meu e-book" no Texto em áudio e nas ferramentas de descrição (`components/SaveToEbook.tsx`, `lib/ebook.ts`); a cada 10 conteúdos forma-se um pacote; organização em capítulos por semelhança de assunto (TF-IDF, sem IA, `lib/ebookEngine.ts`), mentor de escrita por regras, exportação em EPUB, Word, PDF (imprimir), texto e capa PNG (`lib/ebookExport.ts`, `lib/ebookCover.ts`), cópia de segurança em .json. Tudo no navegador. Testado: `tsc`, build, EPUB no epubcheck (0 erros), Word no LibreOffice, tela em jsdom, capa em canvas. NÃO testado: em navegador de verdade e abrindo o EPUB em leitores reais. Guia: `docs/TESTAR-MEU-EBOOK.md`. Ideias seguintes: guardar a gaveta na conta do plano Criador (como a Minha voz), botão "Guardar no e-book" também no Banco de ideias e no Roteiro em blocos, capa com o mascote, e (se o Paulo quiser) IA opcional para reescrever e dar títulos melhores.
- 28/11/2026: **Português formal na página /historia**: "A gente achava que o nosso maior desafio..." virou "Nós achávamos que o maior desafio no começo seria o algoritmo." e "A gente corrigiu a rota... errar menos do que a gente no primeiro dia" virou "Corrigimos a rota, o Sauim assumiu o volante e criamos a plataforma para você errar menos do que erramos no primeiro dia." (sem repetir "a gente"). Regra do Paulo: texto do site em linguagem formal. Pendente de decisão dele: "chamando a gente de SAIUM" (app/historia/page.tsx, 3º parágrafo da seção do nome) ainda é informal; sugestão: "chamando-nos de SAIUM".
- 28/11/2026: **Correção do botão "Abrir o e-mail já preenchido" em /talentos** (e "Quero ajudar" no pé das ferramentas beta): era só um link `mailto:`, que não faz nada em quem não tem programa de e-mail configurado. Agora há 4 caminhos (programa de e-mail, Gmail, Outlook e copiar o texto) e o endereço aparece escrito (`components/HelpMailButtons.tsx`, `lib/talentos.ts`). Testado: links decodificados (destinatário, assunto e texto certos), `tsc`, build e botões no HTML de /talentos e de uma ferramenta beta. NÃO testado: o clique em navegador de verdade (Gmail/Outlook logados e o copiar). Pendente de decisão: o link "Contato" do rodapé continua `mailto:`. Guia: `docs/TESTAR-CONTATO-FACA-PARTE.md`.
- 28/11/2026: **Livro de colorir com 17 páginas** (melhoria da página /colorir; o contador de ferramentas não muda): 7 páginas novas do mascote (Castelo de areia, Jardim das borboletas, Passeio de patinete, O pequeno artista, Montando a alegria, Bolhas de sabão, Caça ao tesouro), feitas no Gemini e montadas por código no padrão do livro (A4 2480 x 3508, preto e branco, título no topo, frase afetiva embaixo da arte e www.sauim.com.br no rodapé). Frases: "Fiz para a mamãe...", "Pintei para você...", "Pintei para a vovó...", "Pintei para o papai...", mais frases de alegria. Cenas cortadas pela borda ganharam moldura arredondada. O PDF foi refeito (17 páginas, sem perda, 7,4 MB). O número de páginas agora é calculado de `lib/colorir.ts` (faixa do topo, bloco da home, /colorir e textos de compartilhamento), como o contador de ferramentas. Scripts reaproveitáveis em `scripts/colorir/` (`gerar-paginas.py`, `gerar-pdf.py`, desenhos originais e fontes). Testado: `tsc`, build, 17 cartões em /colorir, arquivos e PDF servidos. Aguardando o Paulo imprimir 2 ou 3 páginas. Guia: `docs/TESTAR-COLORIR.md`.
- 27/11/2026: **Minha voz (beta)** (a 42ª ferramenta extra, grupo "Do roteiro ao áudio", só no plano Criador): o criador aceita uma declaração de que a voz é a dele, grava 5 a 10 s no microfone (ou envia um arquivo), escolhe qualidade (rápida ou 24 camadas), prepara a voz e gera o áudio dos textos com ela, em WAV ou MP3. Tudo no aparelho, sem API externa e sem custo por uso. Usa o modelo Pocket TTS da Kyutai (CC BY 4.0, que proíbe clonar voz sem consentimento) pela biblioteca `pocket-tts-js` 0.1.0 (MIT), copiada para `lib/pocketTts/` porque o Turbopack não aceita o `import()` dinâmico dela. O modelo (uns 150 MB ou mais) baixa do Hugging Face e o motor ONNX do jsDelivr, ambos já liberados no CSP; sem hospedagem própria. Aviso de beta e de testar só no computador (Chrome/Edge) na tela, nos Termos (uso proibido de voz alheia) e na Privacidade. Correção no caminho: o `Permissions-Policy` bloqueava o microfone, agora `microphone=(self)`. Testado: gravação com microfone falso, guardar e restaurar a gravação, trava sem o aceite, erro amigável sem o modelo. NÃO testado: a geração com o modelo de verdade (o ambiente não alcança o Hugging Face nem o jsDelivr), então sotaque, qualidade e velocidade do português do Brasil estão por avaliar. Possível evolução: hospedar o modelo no próprio site, usar threads (exige cross-origin isolation, que quebraria Turnstile/Google) e ligar a voz clonada ao Texto em áudio. Guia: `docs/TESTAR-MINHA-VOZ-BETA.md`.
- 27/11/2026 (teste do Paulo na Minha voz beta): funcionou e a voz saiu boa, mas a geração é lenta (um texto de 2.390 caracteres em 18 trechos, na qualidade "Melhor"). Adicionado tempo restante estimado e dica de usar "Rápida". Ideias para acelerar, nenhuma testada: (1) comparar "Rápida" x "Melhor" e medir; (2) threads do ONNX, que exigem cross-origin isolation (COOP/COEP só nessa rota) e o worker do ONNX vindo do jsDelivr pode não funcionar assim; (3) hospedar o modelo no próprio site; (4) WebGPU, que a biblioteca atual não usa.
- 27/11/2026: **Pacote do vídeo, fase 2** (melhoria do Texto em áudio; o contador continua em 42): (1) ajuste fino pelos silêncios: ao gerar, cada trecho é medido (`lib/silencios.ts`: silêncio antes, depois e pausas no meio da fala) e a legenda e os capítulos passam a começar quando a fala começa e a trocar nas pausas reais, em vez de espalhar pelo tempo do trecho; sem as medidas, funciona como antes. (2) botão "Baixar tudo em um zip" com o áudio (na velocidade e formato escolhidos), `legenda-sauim.srt` e `capitulos-youtube.txt` (só se os capítulos não têm problemas). Para isso o download foi separado em `buildAudio()` no `Tool.tsx` (mesmo comportamento). Testado: detecção de silêncios com tons, divisão da legenda com pausa, tempos de capítulos e o zip no navegador com uma página temporária (removida). NÃO testado com voz de verdade. Guia: `docs/TESTAR-PACOTE-FASE-2.md`.
- 27/11/2026: **Amostra de 5 s da voz** (melhoria do Texto em áudio, não é uma ferramenta nova: o contador continua em 42): botão "Ouvir amostra de 5 s" ao lado de "Gerar meu áudio". Fala a primeira frase do texto da pessoa (até uns 110 caracteres, cortada no fim de uma frase) ou uma frase padrão, com a voz e a velocidade escolhidas. A criação da sessão de voz foi extraída para `openSession()` e usada pela geração e pela amostra (a geração continua igual). Vozes do plano Criador também tocam a amostra para quem não assinou (ouvir antes de assinar; a geração continua bloqueada). NÃO testada com voz de verdade (o ambiente não alcança a voz); o caminho de erro foi testado. Aguardando o teste do Paulo. Guia: `docs/TESTAR-AMOSTRA-DE-VOZ.md`.
- 26/11/2026: **Vídeo narrado com legenda** (a 41ª ferramenta extra, grupo "Do roteiro ao áudio"): a pessoa escolhe a narração, cola o texto (legenda aproximada, espalhada pela duração) ou um .srt (tempo exato), escolhe formato (vertical 9:16, horizontal 16:9 ou quadrado), fundo (4 cores ou imagem própria), legenda no centro ou embaixo e barra de progresso; vê a prévia e grava o vídeo no navegador (canvas + MediaRecorder), em tempo real, até 10 min. Sai em MP4 (H.264) onde o navegador sabe, senão WebM. Testada: um áudio de 6 s com 2 legendas virou vídeo 720x1280 com áudio e legenda legível. Limitações: grava em tempo real (aba aberta e visível), sem trocar de aba; só um fundo parado (sem cenas nem vídeo de fundo); o MP4/WebM do navegador pode não abrir em todo editor. Guia: `docs/TESTAR-VIDEO-NARRADO.md`.
- 26/11/2026: **Extrair e cortar áudio de vídeo** (a 40ª ferramenta extra, grupo "Do roteiro ao áudio"): escolhe um vídeo (MP4, MOV, WEBM) ou áudio de até 400 MB e 40 minutos, mostra a forma da onda, marca começo e fim (barras ou digitando 1:23,5), suaviza as pontas, e baixa o trecho em MP3 (128/192 kbps, estéreo ou mono) ou WAV. Testada no navegador com um MP4 de 12 s com 3 tons: o corte de 4 a 8 s deu 4,05 s a 880 Hz, o tom certo. NÃO corta nem converte o vídeo em si (isso exigiria ffmpeg no navegador; ficou como ideia). Guia: `docs/TESTAR-EXTRAIR-E-CORTAR-AUDIO.md`.
- 26/11/2026: **Audiolivro e podcast em lote** (a 39ª ferramenta extra, grupo "Do roteiro ao áudio"): texto longo vira capítulos (achados por títulos como "Capítulo 1" ou "# Título", por linhas `---` ou por tamanho de 5 a 20 min, sempre no fim de um parágrafo), cada um gerado com a voz e a velocidade escolhidas, em MP3 ou WAV, com títulos editáveis, botão de parar e continuar, e zip com arquivos numerados e um `sumario.txt` com as durações. Zip próprio sem biblioteca (testado com `unzip -t` e Python). Divisão testada; a geração de voz NÃO foi testada de ponta a ponta no desenvolvimento, porque o ambiente não alcança o Hugging Face (usa o mesmo caminho do Texto em áudio). Aguardando o teste do Paulo com uma voz de verdade. Guia: `docs/TESTAR-AUDIOLIVRO-EM-LOTE.md`.
- 26/11/2026: **Caixa "o que faltou hoje?"** (não é uma ferramenta, então o contador continua em 39): campo de uma frase no pé de cada ferramenta (500 caracteres), anônimo, gravado na tabela `feedback` do Supabase por `/api/feedback` (só o servidor grava; sem e-mail, usuário nem IP; freio de 5 por minuto e campo-isca contra robôs). A política de privacidade ganhou a seção "A caixa o que faltou hoje?". PRECISA rodar o bloco 5 de `supabase/schema.sql` no Supabase antes de funcionar. Todo mês, ler a tabela e alimentar este arquivo. Guia: `docs/TESTAR-CAIXA.md`.
- 26/11/2026: **Plano da semana** (a 38ª ferramenta extra, grupo "Planejar"; marcada como "bom para começar"): o criador marca os dias em que sai um vídeo e recebe a lista de tarefas de cada vídeo (ideia e título, roteiro e começo, narração e volume, miniatura e descrição, publicar), distribuída nos dias anteriores, com caixinhas e atalhos para as ferramentas. Dados só no navegador; as marcas valem para a semana atual. Aguardando o teste do Paulo. Guia: `docs/TESTAR-PLANO-DA-SEMANA.md`.
- 26/11/2026: **Saiu um!** (a 37ª ferramenta extra, grupo "Planejar"; marcada como "bom para começar"): botão para marcar cada vídeo publicado, com total, mês, semana, sequência de semanas seguidas que bateram a meta (1 a 5 por semana) e gráfico das últimas 8 semanas. Dados só no navegador. Lógica da sequência testada com datas. Aguardando o teste do Paulo. Guia: `docs/TESTAR-SAIU-UM.md`.
- 26/11/2026: **Ajuste de volume para o YouTube (LUFS)** (a 36ª ferramenta extra, grupo "Do roteiro ao áudio") e **Roteiro em 4 batidas** (a 35ª extra, grupo "Do roteiro ao áudio", marcada como "bom para começar"). O ajuste mede o volume pelo padrão ITU-R BS.1770 e normaliza para -14, -16 ou -18 LUFS, com limitador suave de picos e saída em MP3 ou WAV; testado com um tom de 1 kHz a -23 dBFS, que mediu -23,0 LUFS e, depois de ajustado para -14, mediu -14,0. As 4 batidas analisam o roteiro (gancho, conflito, virada e resolução) por posição e por frases-chave, ou por partes separadas com `---`, mostrando tempo, proporção e o que ajustar. Aguardando o teste do Paulo com áudio e roteiro reais. Guia: `docs/TESTAR-VOLUME-E-BATIDAS.md`.
- 26/11/2026: **Juntar áudios e músicas** (a 34ª ferramenta extra, a 35ª contando o Texto em áudio; grupo "Do roteiro ao áudio"): junta vários arquivos na ordem da lista, com silêncio ou transição suave, e baixa em MP3 ou WAV. Testada em navegador com tons de 440, 660 e 880 Hz (duração e ordem conferidas). Aguardando o teste do Paulo com músicas reais. Guia: `docs/TESTAR-JUNTAR-AUDIOS.md`.
- 25/11/2026: Pacote do vídeo, fase 1 (legenda .srt e capítulos com tempo real), testado e aprovado pelo Paulo.

## Regra de ouro

**Nenhuma ferramenta ou melhoria nova pode quebrar a engenharia do que já existe.**
Isso vale para o Texto em áudio, o login, a cobrança (cartão e Pix, mensal e anual), o webhook do Mercado Pago, os e-mails, as vozes e os limites do plano grátis.
Toda ideia nova deve:
- entrar como camada nova (arquivos e rotas novas), sem mudar o que as rotas e as tabelas atuais fazem;
- usar no banco só colunas ou tabelas novas e opcionais, e dizer qual SQL rodar ANTES de publicar;
- ter um jeito simples de desfazer (poder desligar sem afetar o resto);
- ser conferida (TypeScript e build) antes da entrega;
- ser entregue em um zip, e dizer exatamente o que mudou e o que não foi tocado.

## Regra do contador de ferramentas (vale para TODA ferramenta nova)

**Toda vez que uma ferramenta for adicionada, o número que o site mostra tem que subir junto** (de 35 para 36, depois 37, e assim por diante). Os números "N ferramentas" e "todas as N ferramentas extras" aparecem na home, na página de ferramentas, no rodapé e nos planos. Eles são **calculados sozinhos** a partir da lista em `lib/tools.ts`, por isso:
1. Registre a ferramenta SEMPRE em `lib/tools.ts` (nome, frase, grupo) e em `components/tools/ToolView.tsx`. Sem isso o número não sobe e a página não existe.
2. Nunca escreva o número à mão em nenhum texto do site. Se precisar do número, importe `EXTRAS` ou `TOTAL` de `lib/brand.ts`.
3. Depois do build, confira se o número mudou na home, em `/ferramentas`, no rodapé e no cartão do plano Criador, e diga ao Paulo qual é o novo número.
4. Textos fora do site (e-mail de boas-vindas, README, planos no Mercado Pago, redes sociais) podem ter o número escrito à mão: procure por ele e atualize. Neste momento (depois do Plano da semana) o site mostra **43 ferramentas** (1 principal + 42 extras). Na próxima ferramenta, vira 44 e 43.

## Como usar

1. Antes de começar um trabalho, leia a lista e veja se alguma ideia ajuda no que será feito.
2. Quando surgir uma ideia nova, acrescente na categoria certa, com o modelo abaixo.
3. Ao terminar uma ideia, mude o estado para **feita** e escreva a data. Não apague: o histórico mostra o caminho.
4. Ao propor melhorias, o Claude cita as ideias desta lista que fazem sentido agora e diz por quê.
5. Os livros-guia estão em `BIBLIOTECA.md`, em 3 categorias. Toda ideia nova deve dizer em qual livro ou categoria se apoia.

Modelo de ideia:
```
- [estado] Título curto. Origem: Paulo | Claude | outra pessoa.
  Para quem: (qual criador ganha com isso). Por que importa: (uma frase). Esforço: baixo | médio | alto.
```
Estados: **nova**, **em análise**, **planejada**, **em andamento**, **feita**, **descartada** (com o motivo).

## Como escolher o que fazer primeiro

Uma ideia sobe na fila quando:
- ajuda o criador a publicar mais, melhor ou com menos esforço;
- é honesta (sem promessa falsa, sem pegadinha) e cabe na nossa política de privacidade;
- aproveita o que já temos (tudo roda no navegador, sem enviar arquivos do criador);
- dá uma razão clara para a pessoa voltar e, mais tarde, assinar;
- **entrega utilidade real**, como o Texto em áudio: um resultado concreto (arquivo, texto pronto, número) em poucos segundos. Ideia que só enfeita fica para depois das que resolvem uma tarefa.

## Rotina: 3 sugestões a cada sessão

Em toda sessão de trabalho no Sauim, a IA pode sugerir **3 melhorias ou ferramentas novas**, baseadas nos livros da `BIBLIOTECA.md` ou em **lançamentos recentes** sobre o tema (pesquisando na internet e confirmando que o livro existe). As sugestões aceitas entram nesta lista; as outras ficam como "em análise" ou "descartada", com o motivo.

## Sugestões para aplicar neste mês (novembro de 2026)


### Ordem sugerida para as 3 de novembro (em 25/11/2026)

Nenhuma das três é tão útil quanto o Texto em áudio. Por isso, a ordem mistura importância e facilidade:

### Candidata a "tão útil quanto o Texto em áudio"

- [feita, fase 1, em 25/11/2026] **Pacote do vídeo**: com um clique, o roteiro vira o áudio, a legenda .srt sincronizada e os capítulos com o tempo real. Origem: Claude.
  Base: Product-Led Growth (chegar ao "Aha!" rápido), Hooked (recompensa imediata), A Fórmula do YouTube. Para quem: todo criador que narra. Por que importa: entrega três arquivos prontos que hoje o criador faz à mão. Observação técnica: o motor de áudio já monta o áudio trecho por trecho (frases e pausas), então a duração real de cada trecho pode ser medida. Fase 1 entregue: legenda .srt com tempos reais e capítulos pelo marcador `[CAPÍTULO: Título]`, tudo no navegador, com interruptor `NEXT_PUBLIC_PACOTE=0`. Guia de testes em `docs/TESTAR-PACOTE.md`. Esforço da fase 1: médio.
  - [nova] **Pacote, fase 2**: ajuste fino achando os silêncios na onda do áudio, para a divisão de frases dentro de um trecho ficar ainda mais exata. Origem: Claude.
  - [nova] **Pacote, fase 2**: zip com áudio, legenda e capítulos (precisa de uma biblioteca pequena de zip). Origem: Claude.

### Base de tudo: geração em segundo plano

- [feita em 26/11/2026, aguardando teste do Paulo] **Tarefas que continuam enquanto a pessoa navega**: o Texto em áudio (e depois transcrição, vídeo e outras tarefas pesadas) segue rodando quando a pessoa abre outra ferramenta, com uma barra de progresso visível em todas as páginas e um aviso quando termina. Tarefas pesadas entram numa fila, uma por vez, para não travar o computador. Origem: Paulo.
  Como fazer sem mexer no motor de voz: manter o componente do Texto em áudio sempre montado na estrutura do site (fora da página) e só "encaixá-lo" na página inicial; ler o estado dele numa barra global. Limite honesto: fechar a aba ou recarregar a página encerra a tarefa, e celulares podem pausar quando o aplicativo vai para o fundo. Esforço: médio. Risco: médio (mexe na vida do componente), por isso exige teste com áudio real.

### Ferramentas candidatas de alto valor (nível Texto em áudio)

Critério: entregar um arquivo pronto, servir em todo vídeo, rodar no navegador e não prender o criador atrás de uma barreira.

- [protótipo entregue em 26/11/2026, aguardando medição] **Legenda automática (áudio ou vídeo para texto e .srt)**, com reconhecimento de voz rodando no navegador. Origem: Claude.
  Para quem: todo criador que fala no vídeo. Alimenta capítulos, cortes e o Mentor de Autores. Esforço: alto (modelo de dezenas a centenas de MB; velocidade e qualidade em português precisam ser medidas no aparelho do criador antes de prometer).
- [nova] **Estúdio de voz**: gravar no navegador, tirar ruído e silêncios, normalizar o volume para o YouTube e baixar. Origem: Claude.
  Para quem: quem grava a própria voz. Esforço: médio a alto.
- [feita em 26/11/2026, aguardando teste do Paulo] **Pacote de publicação**: título A/B, descrição já com os capítulos, hashtags e comentário fixado, a partir do roteiro, dentro do cartão do Pacote do vídeo. Origem: Claude.
  Esforço: baixo a médio (reaproveita ferramentas que já existem).
- [nova] **Cortes para Shorts**: a partir da transcrição, sugerir os melhores trechos de 30 a 60 segundos com horários e legenda. Origem: Claude.
  Depende da Legenda automática. Esforço: médio.
- [nova] **Cortar e converter o vídeo em si** no navegador (a parte de áudio já foi feita em 26/11/2026). Origem: Claude.
  Exige ffmpeg no navegador (ffmpeg.wasm, uns 30 MB que o visitante baixa na primeira vez) e é lento em celular. Só vale se os criadores pedirem na Caixa "o que faltou hoje?". Esforço: alto.
- [nova] **Dublagem**: roteiro em português vira legenda e voz em inglês ou espanhol. Origem: Claude.
  Alto valor, mas tradução no navegador é pesada e a qualidade precisa ser testada. Esforço: alto.
- [nova] **Pesquisa do que as pessoas procuram** para gerar ideias e títulos, pela API oficial do YouTube (exige chave e tem limite diário, e os dados passam pelo servidor). Origem: Claude.
  Esforço: médio.

### Ferramenta grande: Mentor de Autores (e-books para criadores)

- [planejada] **Mentor de Autores: do canal ao livro** (nome provisório). Algoritmo que gera a ideia do e-book, dá nota às ideias, sugere títulos, valida promessas e monta o plano de escrita e o calendário de lançamento, com um Kit pronto para baixar. Origem: Paulo.
  Documentação completa em `docs/MENTOR-DE-EBOOKS.md`. Base: StoryBrand, Palavras Mágicas, Sugarman, Ray Edwards, Mostre Seu Trabalho!, Superfans, Hooked, Product-Led Growth. Esforço: alto, em 4 fases (a fase 1 cabe em um zip).

### Fase do canal (para depois)

- [planejada] **Separar quem está começando de quem já tem canal grande**, perguntando na conta e adaptando o que o site mostra. Origem: Paulo.
  Pauta de quem está começando: não desanimar com poucas ou nenhuma visualização até criar a própria fórmula. O site deve celebrar o que o criador controla (vídeos publicados, constância, aprendizado) e mostrar o caminho, sem comparar com canais gigantes.
  Base: Mostre Seu Trabalho! (Kleon), Superfans (Flynn), Never Split the Difference (Voss, rótulos emocionais). Esforço: médio a alto.

## Posicionamento do Sauim (em decisão, 09/12/2026)

**Por que mudar.** O Paulo comparou a "Minha voz (beta)", gravada no celular, com o ElevenLabs. A voz do ElevenLabs é de primeira linha e a do Sauim não estava à altura. Decisão: **desligar a Minha voz** (feito, ver o histórico) e **parar de competir por qualidade de voz**. O ElevenLabs tem um plano grátis de 10.000 créditos por mês (cerca de 10 minutos de fala, sem licença comercial) e a clonagem de voz só entra a partir do plano Starter (US$ 6 por mês); é um rival forte em voz e não vale a pena disputar nesse terreno.
**Ponto de atenção:** as vozes do Texto em áudio (Piper e Kokoro, rodando no navegador) também não igualam as do ElevenLabs. Antes de decidir o texto da home, o Paulo deve ouvir o MESMO parágrafo nos dois e decidir o quanto a promessa de voz pode aparecer. Nenhum texto do site deve prometer voz "natural", "realista" ou "igual a humana".

**Em que o Sauim é forte de verdade** (só fatos do projeto): ferramentas em português para o criador iniciante, do primeiro vídeo à publicação; funciona no navegador, sem enviar os arquivos da pessoa; Texto em áudio com plano grátis; o Pacote do vídeo (legenda .srt e capítulos com o tempo real do áudio); trilhas guiadas (ver "Arquitetura de telas progressiva").

**Custo de vozes de nuvem no futuro: Amazon Polly x ElevenLabs** (pesquisado em 09/12/2026, preços em dólar por 1 milhão de caracteres, conferir antes de contratar):
- **Amazon Polly:** Standard US$ 4, Neural US$ 16, Generative US$ 30, Long-Form US$ 100. Em português do Brasil: Camila (padrão, neural e **generativa**), Vitória (padrão e neural), Thiago (neural), Ricardo (padrão). Não há voz long-form em pt-BR. Franquia grátis: 5 milhões de caracteres por mês nas vozes Standard, sem prazo; Neural 1 milhão e Generative 100 mil por mês só nos 12 primeiros meses da conta. A AWS estima 1 milhão de caracteres em cerca de 23 horas de áudio.
- **ElevenLabs (API):** US$ 0,08 por mil caracteres nos modelos v4, v3 e v2 Multilingual (US$ 80 por milhão) e US$ 0,04 nos modelos rápidos Flash/Turbo (US$ 40 por milhão). Planos de assinatura de US$ 6 a US$ 990 por mês com caracteres incluídos.
- **Conta:** por caractere, o Polly Neural custa 2,5 a 5 vezes menos que o ElevenLabs e o Polly Generative custa cerca de 1,3 a 2,7 vezes menos. O ElevenLabs é mais caro e soa melhor; a Camila generativa do Polly é a única voz pt-BR do tipo mais natural da Amazon.
- **Decisão pendente do Paulo:** ouvir o mesmo parágrafo na Camila generativa, na Vitória neural e no ElevenLabs antes de escolher. Se qualquer um virar recurso do Sauim: precisa de uma rota no servidor com a chave secreta, limite de caracteres por mês por pessoa, cache do que já foi gerado, atualização da Política de Privacidade (o texto sai do aparelho e vai para servidores nos EUA, LGPD) e conferência dos termos comerciais de cada serviço.

**Opções de posicionamento**
1. **"O caminho do primeiro vídeo" (recomendada).** O Sauim é o guia e as ferramentas de quem está começando; a voz é UM passo da jornada, não a promessa. Combina com a marca ("Comece pequeno. Cresça gigante."), com as 4 portas e com a Porta 1. Não disputa voz. Exemplo de título: "Do primeiro vídeo ao canal no ar, sem se perder." Esforço: médio (home e trilhas).
2. **"O estúdio de bolso para quem não quer aparecer."** Texto, narração, vídeo narrado com legenda, miniatura e publicação em um só lugar. Mostra bem o que já existe, mas depende MAIS da qualidade da voz: só vale se as vozes atuais passarem no teste do parágrafo.
3. **"Grátis e no seu aparelho."** Sem créditos que acabam e sem enviar nada para servidor. É verdade no código, mas é uma prova do posicionamento, não o posicionamento inteiro.

**Recomendação da IA:** 1 como título e 3 como provas ("grátis, no seu aparelho, sem cadastro para começar"), com a voz descrita com honestidade ("narração rápida para rascunhos e vídeos simples"). Quem quer voz ultra-realista usa um serviço especializado, e o Sauim continua útil no roteiro, no título e na publicação. Estado: **aprovada e aplicada em 09/12/2026** (opção 1 como título, opção 3 como provas, voz descrita com honestidade) (textos seguem a categoria B da biblioteca e a "voz sem esforço" do `PADROES.md`).

## Arquitetura de telas progressiva (proposta de 09/12/2026, aguardando decisão do Paulo)

Origem: Paulo (material enviado em 09/12/2026), revisado pela IA. Nada disto foi construído ainda. Base: Não Me Faça Pensar (Krug), Building a StoryBrand (Miller), livros da categoria C.

**Princípio: "Um problema, uma porta."** O visitante novato não vê "60 ferramentas": vê uma pergunta, escolhe uma porta e recebe uma trilha curta. O resto fica guardado. O Sauim age como um garçom que pergunta "o que você está sentindo?" e traz o prato certo, em vez de entregar um cardápio.

**As telas**
1. **Home com 4 portas** (botões grandes, linguagem de dor): "Quero gravar meu primeiro vídeo", "Meu canal não cresce e eu não sei por quê", "Eu travo na hora de publicar", "Já gravo, quero melhorar meus resultados". Título proposto: "Comece pequeno. Cresça gigante." Link discreto no rodapé para quem já conhece: "ver todas as ferramentas".
2. **Trilha guiada** (3 a 5 passos), aberta ao escolher a porta, com "passo 2 de 4" e um botão "Abrir ferramenta" por passo.
3. **Mapa do Sauim** (categorias em cartões que expandem, nunca uma lista de 60 itens).
4. **Novidades**, seção separada para ferramentas novas (Destravar e Produção), para não poluir a home.

**Regras de tela:** nunca mais de 5 opções por tela; sempre um caminho recomendado em destaque; mostrar progresso; ordenar por jornada (ideia, roteiro, gravação, publicação, análise) e nunca por ordem alfabética; "modo avançado" a um clique.

**Trilhas mapeadas para o que JÁ existe** (as ferramentas abaixo estão em `lib/tools.ts`; a Porta 1 inteira dá para montar sem nenhuma ferramenta nova):
- **Porta 1, primeiro vídeo (4 passos):** 1 Ideia: `banco-de-ideias` (opcional `ideias-de-video`). 2 Título e gancho: `gerador-de-titulos` (opcional `validador-de-gancho`). 3 Narração: Texto em áudio (opcional `teleprompter`). 4 Publicação: `checklist-de-publicacao` (opcional `gerador-de-descricao`).
- **Porta 2, canal não cresce:** diagnóstico (novo, ver "Diagnóstico do canal" abaixo), depois `testador-de-titulos` e `simulador-de-ctr`, `revisao-do-video`, e constância com `saiu-um` e `calendario`.
- **Porta 3, travo:** "Destravar" (novo), `roteiro-em-4-batidas`, `teleprompter`, `checklist-de-publicacao`.
- **Porta 4, já gravo:** `painel-do-video`, `revisao-do-video`, `capitulos`, `legendas-srt` e as novas de números (abaixo).

**Pontos que a revisão levantou (decidir com o Paulo)**
1. **A home atual tem o mascote e o Texto em áudio em destaque** (`PADROES.md`, item 1), e o Texto em áudio é o que traz as pessoas pelo Google. Recomendação: manter o mascote e o Texto em áudio e colocar as 4 portas logo abaixo. Alternativa: página `/comecar` só com as portas. Não trocar a home inteira sem o Paulo aprovar.
2. **Contagens do material estavam diferentes do código.** Hoje são 43 ferramentas: ideias 3, roteiro e áudio 15, publicar 10, planejar 10, imagem 4, livro 1. O material falava em 5, 14, 10, 4, 10 e mais 28 novas. Nunca escrever número à mão (regra do contador).
3. **"Nunca mais de 5 opções" não combina com um mapa de 7 categorias.** Proposta de 5 categorias: Ideias e planejamento (13), Roteiro e voz (16, com o e-book), Imagem e publicação (14), Acompanhar resultados (novas) e Destravar (nova).
4. **A lista `/ferramentas` continua existindo** (Google e quem já é usuário). Só deixa de ser a porta de entrada.
5. **"Linguagem de dor" vale para portas, trilhas e cartões**, não para o nome da ferramenta: os nomes em `lib/tools.ts` seguem como a pessoa digitaria no Google ("Gerar minha thumbnail", não "Sua thumbnail parece amadora?").
6. **Cada passo da trilha: 1 ferramenta principal e 1 opcional.** O material pedia "3 a 5 ferramentas" e mostrava 8 na mesma trilha.
7. **"Novidades" mostra no máximo 3 itens recentes**, não dois cartões enormes de "13" e "15 ferramentas".
8. **Mão na massa:** as portas e a trilha precisam de rota nova e dados em arquivo novo (`lib/trilhas.ts`), sem mexer no que existe (regra de ouro). Estado: **em análise**. Esforço: médio.

## Backlog organizado: ferramentas novas do material de 09/12/2026

Origem: Paulo (3 documentos: 15 ideias da série "Produção" baseada no Tube Ritual, 12 ideias baseadas na Fórmula do YouTube e 13 ideias de Destravamento). **Foram 40 ideias; depois de juntar as repetidas, ficam 20 itens: 12 ferramentas novas e 7 melhorias de ferramentas que já existem** (mais 2 ideias descartadas por ora, com o motivo). Entre parênteses, a numeração original: T = Tube Ritual, M = segundo documento, D = Destravamento.

**Regras para aproveitar o material**
- **Não copiar frases dos livros** (nem em inglês, nem traduzidas): usar só a ideia, com palavras do Sauim, e guardar a indicação do capítulo para conferir. O material trazia várias frases entre aspas; elas não entram nas telas.
- **Números do livro são do autor, não do YouTube** (por exemplo, a taxa de inscritos do canal dele e as faixas de abandono). Se aparecerem, é como "exemplo de um canal", nunca como régua que condena o canal do iniciante.
- **Nada de nota 0 a 100 com pesos inventados** nem de insight de exemplo mostrado como se fosse dado real. Resultado só sai de dados do criador, com amostra suficiente e dizendo "pode ser acaso" (`PADROES.md`: só fatos reais).
- **Dados do criador ficam no navegador**, como nas outras ferramentas.

### Constância e evolução (grupo Planejar)
- [feita 09/12/2026] **Trilha dos 100 vídeos** (T3, M1, M3, D13). Linha do tempo com 100 espaços, um selo por vídeo publicado, metas por bloco de 10 ("neste bloco quero aprender a gravar sem travar") e uma mensagem a cada 5 selos. Evolui o `desafio-30-dias` e o `saiu-um`. Origem: Paulo. Para quem: iniciante. Por que importa: celebra o que o criador controla (constância e aprendizado), não os números. Esforço: médio. Base: Derral Eves (aprender fazendo), Mostre Seu Trabalho!.
- [feita 09/12/2026] **Diário do vídeo, em 1 minuto** (M9, D12, M2). Depois de publicar: o que funcionou, o que faria diferente, o que vai testar. A cada 10 vídeos, olhar um vídeo antigo e escolher uma habilidade para treinar, e um relatório de padrões **só quando houver dados** (ex.: 10 vídeos, mínimo de 3 por grupo). Os exemplos do material ("30% mais retenção", "melhora de manhã") eram ilustrativos. Origem: Paulo. Esforço: médio.

### Números do canal (acompanhar resultados)
- [feita 09/12/2026] **Calculadora de inscritos: taxa e meta** (T13, T2). Views e inscritos viram taxa; uma meta de inscritos vira quantas views faltam. Complementa `calculadora-de-ganhos`. Comparar com o próprio histórico do criador. Esforço: baixo.
- [feita 09/12/2026] **Retenção: onde perdi gente** (T10, T11). O criador digita 5 a 10 pontos do gráfico do Studio (segundo e % que ficou), vê a maior queda e o 1º minuto, e recebe **hipóteses** de causa. Não dá para "enviar o gráfico" (é imagem); conferir se o Studio exporta os dados. Já existem ferramentas parecidas no mercado (pesquisa de 08/12/2026); o diferencial seria ligar a queda ao roteiro e ao .srt do Pacote do vídeo. Esforço: médio.
- [feita 09/12/2026] **Velocidade de lançamento** (T12): views nas primeiras 24 h ÷ inscritos. As faixas do material (20% e 50%) não estão no trecho do livro enviado, que só dá um exemplo; tratar como regra prática do Sauim, rotulada, ou mostrar só o número e a evolução do criador. Esforço: baixo.
- [descartada por ora] **Índice de autoridade** (T15) e **Calculadora de confiança** (M6): notas compostas com pesos inventados passam precisão falsa e podem desanimar o iniciante. Alternativa: um painel simples com 3 números reais e a tendência. Reabrir se houver base real.
- [em análise, melhoria] **Checagem dos 3 fatores** (T1): "engajamento x frequência x relevância" é um jeito de lembrar, não uma conta. Projetar "views por mês" passaria precisão que não existe. Versão honesta: 3 perguntas e um próximo passo, como bloco do `plano-da-semana`.

### Imagem e canal
- [feita 09/12/2026] **Thumbnail congruente** (T4): o criador fixa logo, cor, fonte e borda, e o Sauim gera modelos por playlist no mesmo estilo. Esforço: médio.
- [em análise] **Teste de miniatura: contraste e tamanho pequeno** (T5): dá para medir contraste, quantidade de texto e como fica em tamanho de lista; "tem rosto" exige modelo de detecção (avaliar peso e licença). Nota só se explicar os critérios. Já existe `simulador-de-ctr`. Esforço: médio.
- [feita 09/12/2026] **Organizador de playlists** (T6): o criador digita títulos, o Sauim agrupa por tema e mostra os "órfãos". Esforço: médio.
- [feita 09/12/2026] **Auditoria da página do canal** (T14): checklist (trailer curto, arte legível, playlists organizadas, logo nas miniaturas) e os 3 ajustes mais importantes. Esforço: baixo.

### Roteiro e publicação
- [feita 09/12/2026] **Gancho dos primeiros 15 segundos** (T7): palavra-chave principal dita cedo e "o que eu ganho?". Não sobe o contador. Esforço: baixo.
- [planejada] **Gancho magnético** (D8, D7): gera 5 estilos de abertura a partir do tema. Cada modelo avisa "só use se o vídeo entregar o que promete" (curiosidade sem entrega vira isca). O exercício de 60 segundos vai para dentro do Destravar. Esforço: baixo.
- [feita 09/12/2026] **Chamada final (CTA): uma só** (T9, D10): conta quantas chamadas há no fim do roteiro e sugere 3 versões de uma. Não usar o modelo que promete resultado ("vai acontecer"). Esforço: baixo.
- [feita 09/12/2026] **Ponte de confiança** (D9): 3 frases de conexão que o criador completa com a **própria** história; o Sauim nunca inventa experiência por ele.
- [feita 09/12/2026] **Início, meio e fim com checagem da promessa** (T8): confere se o que o título promete aparece no meio.
- [feita 09/12/2026] **Teste de ideia em 3 perguntas** (M8, M7): "alguém contaria isso a um amigo?", "resolve um problema ou desperta curiosidade?", "qual é a UMA coisa que vão lembrar?". Só perguntas, sem análise automática de "memorável".
- [planejada, melhoria de `checklist-de-publicacao`] **Termômetro de profissionalismo** (M10): 10 itens, "amador, mediano ou profissional" e o próximo passo de maior efeito. O tom nunca humilha o iniciante.
- [descartada] **Diagnóstico de algoritmo** (M12): diz que o algoritmo recompensa palavras-chave, curiosidade e clareza, o que simplifica demais, e já é coberto por `testador-de-titulos` e `gerador-de-descricao`.

### Diagnóstico e rotas (a base das portas)
- [feita 09/12/2026] **Diagnóstico do canal** (M4, M5, M11): perguntas guiadas (sintoma, desde quando, o que mudou) que terminam em 3 hipóteses e 1 experimento. É a Porta 2. O "banco de dores" vira a memória das respostas e o "playbook de estratégia" são as trilhas. Hipótese não é diagnóstico: o texto deve dizer isso. Esforço: médio.

### Destravar (Porta 3): UMA ferramenta guiada, não 13
Os 13 itens do documento de Destravamento viram um fluxo só, em 5 etapas: **nomear** o pensamento (D1), **desmontar** (fato ou opinião, tem certeza de que é verdade, o que acontece quando acredita, como seria sem) (D2), **provas contrárias** guardadas no cofre (D3, D11), **âncora** (visualização de 3 minutos, que o Sauim pode narrar com a própria voz) (D4) e **micro-ação** (60 segundos, 3 frases e o teleprompter) (D5, D6, D7). Quanto à contagem: dividir um fluxo em 7 "ferramentas" para inflar o número seria enganoso. Conta como 1.
- [feita 09/12/2026] **Destravar.** Origem: Paulo. Para quem: quem trava na hora de gravar ou publicar. Por que importa: transforma a trava em um primeiro passo de 60 segundos. Esforço: médio a alto (texto e fluxo). Base: Nunca Divida a Diferença (Voss, rótulos emocionais), Mostre Seu Trabalho!.
- **Cuidados (obrigatórios):**
  - Não é terapia e não deve parecer; evitar linguagem clínica.
  - O campo livre pode receber sofrimento de verdade. Se aparecerem sinais sérios (não querer viver, se machucar), o fluxo para, mostra uma mensagem acolhedora com o CVV (telefone 188, 24 horas) e **não salva** essa frase.
  - O "Choque de realidade" (D5) generaliza ("ninguém está pensando em você") e pode soar duro: reescrever em tom acolhedor e verdadeiro, no padrão "humano, claro e profissional" do `PADROES.md`.
  - Para cansaço: oferecer pausa e descanso, não só mais ação.
  - A frase alternativa final é uma sugestão editável, nunca imposta.
  - Cofre e diário só no navegador.

### Ordem recomendada
1. **Home com portas + trilha da Porta 1** (usa só ferramentas existentes, risco mínimo).
2. **Destravar** (Porta 3, diferencial forte).
3. **Diário do vídeo + Trilha dos 100 vídeos** (razão para voltar toda semana).
4. **Calculadora de inscritos, Chamada final e melhorias de roteiro** (baixo esforço).
5. **Diagnóstico do canal** (Porta 2), depois as demais.

**Contador:** as 12 ferramentas novas levariam o site de 43 para 55. Para chegar perto de 60 sem inflar, já estão na fila a Legenda automática, o Estúdio de voz e os Cortes para Shorts.

## Sugestões da IA (08/12/2026), aguardando aprovação do Paulo
Já pesquisado: o YouTube agora faz teste A/B de título e miniatura, dublagem automática e o Ask Studio; **não competir nisso**. O teste A/B do Studio ainda não cobre Shorts.
- [em análise] **Legenda animada para Shorts** (palavra por palavra, com a transcrição). Depende da Legenda automática. Esforço: alto.
- [em análise] **Tirar o fundo da minha foto** (para a thumbnail). Conferir a licença do modelo (alguns são só para uso não comercial). Esforço: médio.
- [em análise] **Limpar a minha gravação** (ruído e volume), primeira parte do Estúdio de voz. Esforço: médio.
- [em análise] **Traduzir legenda mantendo os tempos** (.srt). Conferir licença do modelo de tradução. Esforço: médio.
- [em análise] **Kit de publi** (quanto cobrar, media kit em PDF, proposta) e **Controle de parcerias** (precisa do banco de dados). Esforço: médio.
- [em análise] **Os 3 segundos** (o que a pessoa ouve em 3 s, com o tempo real do áudio), **Cronômetro da promessa** (em que minuto o roteiro cumpre o que o título promete), **Caderno de testes com honestidade estatística** (ganchos de Shorts, dizendo "ainda não dá para concluir"), **Frase que pega** (frase mais repetível do roteiro, em cartão de compartilhamento). O **Diário de bastidores** (Mostre Seu Trabalho!) usa o mesmo registro do Diário do vídeo. Não pesquisei a fundo se alguma já existe.
- [descartada] **Baixar vídeo ou áudio do YouTube por link.** Motivo: viola os Termos do YouTube; há decisões judiciais recentes contra esse tipo de ferramenta; no Brasil a Lei 9.610 exige autorização do autor; e o Sauim roda no navegador, sem servidor para isso. Alternativas legais: extrair áudio do arquivo que a pessoa já tem (já existe) e um guia "como baixar o seu próprio vídeo no YouTube Studio".

## Voz e áudio

- [planejada] Vozes mais naturais no plano premium, com as 3 vozes do Kokoro em português do Brasil (Dora, Alex e Santa). Origem: Paulo.
  Para quem: criadores que querem narração com mais emoção. Por que importa: é o que separa o premium do resto. Esforço: alto.
- [em análise] Contador de uso visível no plano grátis ("você usou X de 10.000 caracteres este mês"). Origem: combinada na conversa Paulo + Claude.
  Para quem: quem testa o grátis. Por que importa: transparência é o nosso diferencial. Esforço: médio.

## Ferramentas para o criador

- [nova] Salvar os últimos roteiros e títulos na conta, para continuar de onde parou em qualquer aparelho. Origem: Claude.
  Para quem: assinantes. Por que importa: uma razão a mais para entrar na conta. Esforço: médio.
  Para quem: quem quer constância. Por que importa: transforma o conjunto de ferramentas em hábito. Esforço: médio.

## Conta e cobrança

- [nova] Avisar por e-mail alguns dias antes da renovação do plano anual no cartão. Origem: Claude.
  Para quem: assinantes do anual. Por que importa: confiança e menos pedidos de reembolso. Esforço: baixo.
- [nova] Trocar do plano mensal para o anual direto na página Minha conta. Origem: Claude.
  Para quem: assinantes mensais. Por que importa: aumenta o anual sem esforço de venda. Esforço: médio.
- [nova] E-mails de login do Supabase (confirmar cadastro e redefinir senha) em português, no tom do Sauim. Origem: Claude.
  Para quem: quem cria conta. Por que importa: primeira impressão profissional. Esforço: baixo.

## Comunidade e crescimento

- [nova] Página pública de histórias de canais que começaram pequenos usando o Sauim (com autorização de cada criador). Origem: Claude.
  Para quem: quem está começando. Por que importa: prova real, sem exagero. Esforço: médio.
- [nova] Programa de indicação: quem indica um criador ganha algo útil (por exemplo, um mês do plano). Origem: Claude.
  Para quem: assinantes. Por que importa: crescimento feito por quem já gosta do Sauim. Esforço: alto.

## Plano Estúdio (em breve)

- [planejada] Múltiplos perfis de DNA de marca, exportação em lote de roteiros, capítulos e .srt, e calendários separados por canal. Origem: Paulo.
  Para quem: quem produz em escala. Por que importa: abre um plano de valor mais alto. Esforço: alto.

## Ideias novas (acrescente aqui)

-

- Minha voz (beta), correções: Parar de verdade (flag no componente), fila única de geração (sem mistura de vozes), clone com nome único, e a voz aparece como "Minha voz (beta)" na lista do Texto em áudio (Criador, gravação local). Lib: lib/cloneVoice.ts. Contador segue 43.
- Minha voz no Texto em áudio: trechos quebrados em 250 letras e seletor de qualidade (Rápida/Melhor) ao escolher a voz.
- Minha voz: gravação sem filtros do navegador (eco/ruído/ganho), corte de silêncio nas pontas e pico normalizado a -1 dB; regravar para valer.
- Faça parte (/talentos) + convite 'ajude a aperfeiçoar' no pé das ferramentas com beta:true (hoje só Minha voz). Link mailto com ferramenta e área no título; sem servidor. Contador segue 43.
- Beta marcado em: Minha voz, Audiolivro em lote, Extrair e cortar áudio, Vídeo narrado (selo 'beta' nos cartões e título + convite 'Faça parte').
- Página /colorir: livro de colorir do mascote (10 páginas A4 P&B com www.sauim.com.br no rodapé, PDF + PNGs), botão de compartilhar com #ColoreComOSauim, link no rodapé. Em public/colorir/. Sete páginas ficaram de fora (play vermelho parecido com YouTube, rosto bravo, estilo olhos fechados). Contador segue 43.
- Promoção do livro de colorir em destaque: faixa azul no topo de todas as páginas, link 'Colorir grátis' no menu, bloco com a capa na home (depois do Texto em áudio) e na lista de ferramentas. lib/cloneEngine.ts virou arquivo vazio (versão antiga quebrava o build com lsdSteps).
