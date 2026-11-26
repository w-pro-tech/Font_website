# Input

Campo de texto com rótulo, ajuda e erro, usado no painel e na caixa de mensagem do widget.

- O rótulo é obrigatório no painel; no widget o campo usa só `placeholder` e `aria-label`.
- `hint` explica o formato em `ink-muted`; `error` troca o contorno e o texto para `danger` e diz como corrigir ("Indique um nome com pelo menos 3 letras").
- Altura 40px, `radius-md`, contorno `line-strong` (3:1 sobre o fundo).

O consumidor fornece `value`/`onChange` e a validação.
