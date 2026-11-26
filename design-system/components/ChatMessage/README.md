# ChatMessage

Uma mensagem da conversa: do utilizador (direita, `primary`) ou do assistente (esquerda, `surface-raised` com contorno `line`).

- **Resposta com fonte:** o texto e, por baixo, um SourceChip por documento usado (máximo 3).
- **Sem resposta** (`status="unanswered"`): fundo `warning-soft`, texto honesto ("Não encontrei esta informação nos documentos.") e o botão "Falar com a equipa", que abre a recolha de contacto. Estas perguntas alimentam a analítica do painel.
- Mensagens seguidas do mesmo autor ficam a `space-2`; o canto mais próximo do autor usa `radius-sm`.

O consumidor fornece o texto, as fontes e o `onHandoff`.
