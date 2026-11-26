# Button

Botão de ação, com quatro variantes e dois tamanhos.

- **primary** (`primary` / `on-primary`): a ação para que o ecrã existe — "Publicar assistente", "Carregar documentos". No máximo uma por ecrã.
- **secondary** (predefinido): ações comuns, contorno `line-strong`.
- **ghost**: ações discretas em listas e cabeçalhos, texto `primary-text`.
- **danger**: apagar ou desligar; pede sempre confirmação.
- **CTA do hero** (`className="ft-btn-cta"`): primary com o brilho `shadow-cta`. Só uma vez, no hero da landing page.
- Texto em Poppins 600 (estilo `button`).
- `size="sm"` (32px) dentro do widget e em tabelas; `md` (40px) no resto.

Texto começa por verbo e tem duas a três palavras. O consumidor fornece o `onClick` e, quando é um ícone, o texto acessível.
