# Fonti — design system

**Proposta v0.2 · novembro de 2026.** Linguagem visual inspirada no Shortwave (SaaS de IA escuro, frio e funcional), adaptada e não copiada: escuro por omissão, azul como única cor de marca, títulos em Poppins de peso leve, muito espaço. O Fonti transforma os documentos de uma organização (PDFs, FAQs, regulamentos, preçários) num assistente virtual que responde 24/7 e mostra sempre de onde vem cada resposta. Este sistema cobre as três superfícies do produto: o **widget** incorporado no site do cliente (MVP), a **página publicada** do assistente e o **painel** onde a organização carrega documentos e vê as perguntas sem resposta.

Ainda não existe logótipo nem identidade anterior: tudo aqui é uma proposta de partida, para validar e ajustar antes do MVP (janeiro de 2027). Enquanto não houver logótipo, o nome escreve-se em texto: **Fonti**, Poppins 500.

## Princípios

1. **A fonte é a marca.** O nome vem de *fonte*. Cada resposta mostra o documento e a página de onde saiu, com o chip de fonte em `source` / `source-soft` (turquesa). É a única cor fora da família azul, para se distinguir à primeira vista.
2. **Escuro, frio e focado.** O produto e a landing page vivem num fundo quase preto (`surface`), com cartões ligeiramente mais claros (`surface-raised`), contornos finos e um só azul (`primary`). Paleta fria e quase monocromática; a utilidade vem antes da decoração. Sem gradientes coloridos nem efeitos de vidro.
3. **Discreto no site do cliente.** O widget vive dentro de sites com outras identidades. A organização escolhe o tema (escuro ou claro); poucas cores, cantos suaves e `shadow-widget` para se destacar sem competir com a marca do cliente.
4. **Honesto quando não sabe.** Quando não há resposta nos documentos, o assistente diz isso e oferece contacto humano. Esse estado tem desenho próprio (ver ChatMessage).

## Voz e escrita

- Português de Portugal no produto e nos exemplos; frases curtas, na segunda pessoa de cortesia ("Pode enviar…").
- **Fazer:** responder primeiro, explicar depois; citar a fonte ("Segundo o Regulamento Interno, p. 4…"); dizer claramente "Não encontrei esta informação nos documentos".
- **Evitar:** exclamações, emoji, promessas que os documentos não sustentam, jargão de IA ("modelo", "tokens", "prompt") na interface do cliente final.
- Botões começam por verbo, em minúsculas a seguir à primeira palavra: "Carregar documentos", "Publicar assistente", "Falar com a equipa".

## Fundamentos visuais

- **Cor.** Neutros frios (`surface`, `surface-raised`, `ink`, `ink-muted`) com um único azul de marca, `primary`, e um azul claro para ligações e destaques (`primary-text`). `primary` aparece no máximo uma vez como ação principal por ecrã, e na bolha do utilizador. Texto sobre `primary` é sempre `on-primary`. Estados usam `success`, `warning`, `danger` com os respetivos `-soft` como fundo. Todos os pares de texto indicados nas notas dos tokens cumprem 4.5:1 nos dois temas.
- **Temas.** Dois temas completos, com os mesmos tokens e os mesmos níveis de contraste: **Escuro** (predefinido) e **Claro**. O escuro usa fundo quase preto e camadas mais claras; o claro inverte a lógica com fundo branco-azulado (`surface` #f7f8fc), cartões brancos e contornos cinza-frio — o mesmo azul de marca nos dois. O painel e a landing page seguem a preferência do sistema operativo e têm um interruptor; o widget tem três opções no painel: escuro, claro ou automático (segue o `prefers-color-scheme` do visitante). Cada pré-visualização de componente mostra os dois temas lado a lado. Para aplicar um tema, basta `data-theme="dark"` ou `data-theme="light"` no elemento-raiz.
- **Tipografia.** Duas famílias (Google Fonts): **Poppins** para títulos e botões, em peso 400–500 e tamanhos grandes no hero; **Inter** para texto corrido, por ser mais legível em tamanhos pequenos. JetBrains Mono só para o snippet de incorporação. Escala: `display` 56, `h1` 32, `h2` 22, `h3` 16, `button` 14 (Poppins) · `body` 15, `body-sm` 13, `label` 13, `caption` 12 (Inter).
- **Espaço.** Grelha de 4px: `space-1` a `space-8` na interface; `space-16` (64px) entre secções da landing page. O widget usa `space-4` de padding e `space-2` entre mensagens.
- **Forma.** Cantos contidos: `radius-md` (8px) para botões, campos e cartões, `radius-lg` (12px) para bolhas e painel do widget, `radius-full` para o botão flutuante.
- **Profundidade.** No escuro, a hierarquia faz-se com camadas (`surface` → `surface-raised`) e contornos `line` de 12% de branco, não com sombras. Sombras só onde algo flutua (`shadow-widget`) e um brilho azul discreto no CTA do hero (`shadow-cta`).
- **Foco.** Anel de 2px em `focus`, afastado 2px, em todos os elementos interativos.

## Iconografia

Ícones de traço de 1.75px, 20px, cantos arredondados, numa só cor (`currentColor`). Proposta: [Lucide](https://lucide.dev) para o MVP — `file-text` (fonte), `send` (enviar), `message-circle` (botão do widget), `upload` (carregar), `user-round` (contacto humano). Sem ícones coloridos nem ilustrações dentro do widget.

## Componentes

| Componente | Para quê |
| --- | --- |
| Button | Ações: principal, secundária e discreta. |
| Input | Campos do painel e caixa de mensagem do widget. |
| SourceChip | A citação de fonte que acompanha cada resposta. |
| ChatMessage | Bolhas do utilizador e do assistente, incluindo "sem resposta". |
| ChatWidget | O widget completo do MVP: cabeçalho, conversa e caixa de mensagem. |

Os componentes estão em `components/bundle.js` como `window.Fonti` e precisam de React 18 na página. Em Next.js + Tailwind, usar os tokens como variáveis CSS (`var(--primary)`, `var(--radius-md)`) no `tailwind.config` em vez de copiar os valores.

## Em aberto

- Logótipo e símbolo (proposta: um marcador de citação ou uma gota, a partir da ideia de *fonte*).
- Personalização por cliente: deixar a organização trocar `primary` do widget pela cor da sua marca, mantendo `source` fixo.
- Componentes do painel (lista de documentos, upload, analítica de perguntas sem resposta).
