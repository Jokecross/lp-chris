-- ============================================================
-- Table des leads de la page de vente Chris (sans CRM pour l'instant).
-- À passer une fois dans le SQL Editor du projet Supabase de Chris.
-- La page n'a que le droit d'INSÉRER : personne ne lit les leads avec
-- la clé anon. Les contrôles sont faits par la base, pas seulement par la page.
-- ============================================================

create table if not exists public.leads (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  source         text not null default 'chris' check (char_length(source) <= 60),
  first_name     text not null check (char_length(first_name) between 1 and 80),
  last_name      text not null check (char_length(last_name) between 1 and 80),
  phone          text not null check (phone ~ '^\+[0-9]{8,15}$'),
  email          text not null check (char_length(email) <= 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  niveau         text not null check (niveau in ('Jamais tradé', 'Débutant', 'J''ai déjà tradé', 'J''ai déjà un bot')),
  pays           text not null check (char_length(pays) between 1 and 80),
  consent_appel  boolean not null check (consent_appel),
  majeur         boolean not null check (majeur),
  page_url       text check (char_length(page_url) <= 300),
  ref            text check (char_length(ref) <= 120),
  utm_source     text check (char_length(utm_source) <= 120),
  utm_medium     text check (char_length(utm_medium) <= 120),
  utm_campaign   text check (char_length(utm_campaign) <= 120),
  utm_content    text check (char_length(utm_content) <= 120),
  utm_term       text check (char_length(utm_term) <= 120),
  test           boolean not null default false,
  -- Rempli le jour où un CRM est branché (sendLeadToCrm).
  crm_envoye_at  timestamptz
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- La page (rôle anon) peut seulement insérer. Pas de lecture, pas de modification.
revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;

drop policy if exists "page_insere_leads" on public.leads;
create policy "page_insere_leads" on public.leads
  for insert to anon
  with check (crm_envoye_at is null);
