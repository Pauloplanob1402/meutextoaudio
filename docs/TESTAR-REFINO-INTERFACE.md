# Testar: refino da interface (limpa, leve, mobile-first)

Regras seguidas (do pedido do Paulo): fundo claro, texto escuro, uma cor de destaque no botão principal; blocos de 2 a 3 linhas no celular; cartões simples com borda sutil; sem explicar "por baixo dos panos" como o e-mail funciona; nada de muralha de texto.

## O que mudou
1. **/talentos ("Faça parte") refeita**, na estrutura pedida: título curto ("Construímos ferramentas em teste aberto"), uma frase, um botão ("Quero ajudar"); seção "Ferramentas em teste" com um cartão por ferramenta beta (etiqueta "Em teste", botões "Testar" e "Quero ajudar", este escolhe a ferramenta no formulário e rola até ele); seção "Faça parte" com 3 cartões curtos (quem pode ajudar, como pode ser, o que acontece depois) e o formulário num cartão só. Saiu a explicação longa de como o e-mail funciona e a lista "O que contar no e-mail" (as perguntas já vão dentro do e-mail).
2. **Botões de e-mail simplificados** (`components/HelpMailButtons.tsx`): um botão principal ("Quero ajudar") e três atalhos pequenos (Gmail, Outlook, Copiar texto), com uma linha curta embaixo. Os quatro caminhos continuam funcionando (o botão que não abria sem programa de e-mail segue resolvido).
3. **Convite no pé das ferramentas em teste** (`components/HelpInvite.tsx`): título, uma frase, a área e um botão. Sem parágrafo técnico.
4. **Home**: a lista das 42 ferramentas mostra só 6 até o toque em "Ver todas as 42 ferramentas" (os outros cartões continuam na página, só escondidos). A home no celular caiu de 18.037 px para 11.925 px de altura. O texto do bloco do e-book e o parágrafo "Um nome com dois sentidos" ficaram mais curtos; o lead de /ferramentas também.
5. **CSS novo e só aditivo** (`app/refino.css`, carregado por último): espaçamento dos títulos em páginas de leitura, cartões, botões e lista recolhida. Nada do CSS antigo foi apagado.

## O que NÃO mudou (de propósito)
- A home continua com o Texto em áudio no topo: ele é o produto principal. A "estrutura da tela inicial" do pedido foi aplicada à página Faça parte (é a que tem esse conteúdo). Se o Paulo quiser a home trocada por um hero + cartões de ferramentas em teste, é uma decisão à parte.
- Páginas legais, "Nossa história", planos e preços, telas das ferramentas e conta/login: só herdam o espaçamento geral; os textos não foram mexidos.

## Como foi testado (navegador de verdade, Chromium sem tela)
- 12 páginas x 4 larguras (360, 390, 768 e 1280 px): 48 de 48 sem rolagem horizontal e sem erro de página (antes e depois).
- Cliques: "Quero ajudar" do cartão escolhe a ferramenta no formulário e rola até ele; os links de e-mail, Gmail e Outlook saem com o assunto certo; "Copiar texto" copia o texto; "Ver todas" mostra as 42; o botão "Mandar para o meu e-book" na home grava o texto; o convite aparece no pé de uma ferramenta em teste.
- Não testado: iPhone/Safari de verdade; telas das ferramentas com plano Criador ativo (precisam de login real).

## O que o Paulo confere no celular
Abra /talentos, a home (role até "Ver todas"), /ferramentas e o pé de uma ferramenta em teste (por exemplo, Vídeo narrado). Se algum texto ainda parecer longo, mande a frase.
