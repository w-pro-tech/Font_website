# ChatWidget

O widget completo do MVP: o painel que abre no site do cliente, com cabeçalho, conversa e caixa de mensagem.

- 360px de largura em desktop; em ecrãs até 480px ocupa a largura toda.
- Cabeçalho em `surface-raised` com avatar (inicial do assistente sobre `primary`), nome definido pela organização e a linha "Responde com base nos nossos documentos" — a promessa do produto, visível desde a primeira mensagem.
- `shadow-widget` e `radius-lg` porque flutua sobre outra página.
- Rodapé "Com tecnologia Fonti" em `ink-muted`: visível no plano gratuito, removível nos planos pagos.
- Fechado, o widget é um botão circular de 56px (`radius-full`, `primary`, ícone de conversa) no canto inferior direito.

O consumidor fornece as mensagens, o `onSend` (pedido à API) e o `onClose`.
