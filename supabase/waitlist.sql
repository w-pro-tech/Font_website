-- Tabela da lista de espera da landing page.
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  organization text,
  sector text,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

-- O site só pode inserir; ninguém lê a lista com a chave anónima.
create policy "waitlist insert (anon)" on public.waitlist
  for insert to anon with check (true);
