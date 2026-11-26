# Fonti — website

Landing page do Fonti: o assistente que transforma os documentos de uma organização num assistente para o site, com a fonte de cada resposta.

Next.js (App Router) + Tailwind CSS 4, com o design system em `design-system/` (proposta v0.2).

## Começar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

- `app/page.tsx`: a landing page (hero, problema, como funciona, vantagens, para quem, roadmap, perguntas, acesso antecipado).
- `app/tokens.css`: cópia de `design-system/tokens.css`. As cores ficam disponíveis como utilitários Tailwind (`bg-surface`, `text-ink-muted`, `text-primary-text`…) em `app/globals.css`.
- `components/fonti/`: componentes do design system (Button, Input, SourceChip, ChatMessage, ChatWidget) portados para React/TypeScript.
- `components/site/`: peças da landing page (assistente de demonstração, tema, lista de espera, FAQ).
- `lib/demo.ts`: o assistente de demonstração. Responde por palavras-chave a partir da visão geral do Fonti, cita a página e mostra o estado "sem resposta" quando não sabe. Não usa nenhum modelo de linguagem.
- `app/api/waitlist/route.ts`: guarda os pedidos de acesso antecipado no Supabase.

## Lista de espera (Supabase)

1. Corra `supabase/waitlist.sql` no SQL editor do projeto Supabase.
2. Copie `.env.example` para `.env.local` e preencha `SUPABASE_URL` e `SUPABASE_ANON_KEY`.

Sem estas variáveis, o formulário mostra "A lista de espera ainda não está ativa".

## Temas

Escuro por omissão; segue a preferência do sistema e tem um interruptor no cabeçalho (guardado em `localStorage`). Para aplicar um tema: `data-theme="dark"` ou `data-theme="light"` no `<html>`.
