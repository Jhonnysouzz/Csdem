-- ============================================================
-- CSDEM — Schema inicial
-- Execute este SQL no Supabase SQL Editor:
-- https://supabase.com/dashboard/project/qvqlssmenwqrqswnoxvs/sql/new
-- ============================================================

-- Habilita extensão UUID
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABELA: demos
-- Arquivos .dem enviados pelos usuários
-- ============================================================
create table if not exists public.demos (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  filename      text not null,
  file_size     bigint not null default 0,
  storage_path  text not null,
  status        text not null default 'pending'
                  check (status in ('pending', 'processing', 'done', 'error')),
  error_message text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ============================================================
-- TABELA: matches
-- Partidas extraídas dos demos
-- ============================================================
create table if not exists public.matches (
  id            uuid primary key default uuid_generate_v4(),
  demo_id       uuid not null references public.demos(id) on delete cascade,
  user_id       uuid not null references auth.users(id) on delete cascade,
  map_name      text not null,
  played_at     timestamptz,
  duration_secs int not null default 0,
  -- Placar: equipe CT e T
  score_ct      int not null default 0,
  score_t       int not null default 0,
  -- Time do usuário
  player_team   text check (player_team in ('CT', 'T', 'unknown')),
  result        text check (result in ('win', 'loss', 'draw', 'unknown')),
  created_at    timestamptz not null default now()
);

-- ============================================================
-- TABELA: players
-- Jogadores em cada partida
-- ============================================================
create table if not exists public.players (
  id            uuid primary key default uuid_generate_v4(),
  match_id      uuid not null references public.matches(id) on delete cascade,
  steam_id      text,
  name          text not null,
  team          text check (team in ('CT', 'T')),
  kills         int not null default 0,
  deaths        int not null default 0,
  assists       int not null default 0,
  adr           float not null default 0,
  hs_percent    float not null default 0,
  rating        float not null default 0,
  is_local_user boolean not null default false
);

-- ============================================================
-- TABELA: rounds
-- Rounds de cada partida
-- ============================================================
create table if not exists public.rounds (
  id            uuid primary key default uuid_generate_v4(),
  match_id      uuid not null references public.matches(id) on delete cascade,
  round_number  int not null,
  winner_team   text check (winner_team in ('CT', 'T')),
  win_reason    text,  -- e.g. 'bomb_defused', 'ct_win_elimination', 't_win_bomb'
  duration_secs int not null default 0,
  tick_start    bigint,
  tick_end      bigint
);

-- ============================================================
-- TABELA: kills
-- Kills individuais (para geração de clipes)
-- ============================================================
create table if not exists public.kills (
  id              uuid primary key default uuid_generate_v4(),
  match_id        uuid not null references public.matches(id) on delete cascade,
  round_id        uuid references public.rounds(id) on delete set null,
  tick            bigint not null,
  time_secs       float not null default 0,
  -- Quem matou
  killer_steam_id text,
  killer_name     text,
  killer_team     text,
  -- Quem morreu
  victim_steam_id text,
  victim_name     text,
  victim_team     text,
  -- Detalhes
  weapon          text,
  headshot        boolean not null default false,
  through_smoke   boolean not null default false,
  noscope         boolean not null default false,
  attacker_blind  boolean not null default false,
  -- Flag: kill do jogador local
  is_local_kill   boolean not null default false,
  created_at      timestamptz not null default now()
);

-- ============================================================
-- TABELA: clips
-- Clipes de vídeo gerados
-- ============================================================
create table if not exists public.clips (
  id              uuid primary key default uuid_generate_v4(),
  match_id        uuid not null references public.matches(id) on delete cascade,
  user_id         uuid not null references auth.users(id) on delete cascade,
  -- Kills incluídas no clipe
  kill_ids        uuid[] not null default '{}',
  -- Vídeo
  storage_path    text,
  duration_secs   float not null default 0,
  status          text not null default 'pending'
                    check (status in ('pending', 'processing', 'done', 'error')),
  error_message   text,
  -- Configurações de corte
  seconds_before  int not null default 3,
  seconds_after   int not null default 2,
  created_at      timestamptz not null default now()
);

-- ============================================================
-- TRIGGERS: atualiza updated_at automaticamente
-- ============================================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger demos_set_updated_at
  before update on public.demos
  for each row execute function public.set_updated_at();

-- ============================================================
-- ÍNDICES
-- ============================================================
create index if not exists idx_demos_user_id    on public.demos(user_id);
create index if not exists idx_demos_status      on public.demos(status);
create index if not exists idx_matches_demo_id   on public.matches(demo_id);
create index if not exists idx_matches_user_id   on public.matches(user_id);
create index if not exists idx_kills_match_id    on public.kills(match_id);
create index if not exists idx_kills_tick        on public.kills(tick);
create index if not exists idx_kills_local       on public.kills(is_local_kill) where is_local_kill = true;
create index if not exists idx_clips_user_id     on public.clips(user_id);
create index if not exists idx_clips_status      on public.clips(status);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Cada usuário vê APENAS seus próprios dados
-- ============================================================

alter table public.demos    enable row level security;
alter table public.matches  enable row level security;
alter table public.players  enable row level security;
alter table public.rounds   enable row level security;
alter table public.kills    enable row level security;
alter table public.clips    enable row level security;

-- DEMOS
create policy "users_own_demos" on public.demos
  for all using (auth.uid() = user_id);

-- MATCHES
create policy "users_own_matches" on public.matches
  for all using (auth.uid() = user_id);

-- PLAYERS (acessível via match do usuário)
create policy "users_own_players" on public.players
  for all using (
    exists (
      select 1 from public.matches m
      where m.id = match_id and m.user_id = auth.uid()
    )
  );

-- ROUNDS (acessível via match do usuário)
create policy "users_own_rounds" on public.rounds
  for all using (
    exists (
      select 1 from public.matches m
      where m.id = match_id and m.user_id = auth.uid()
    )
  );

-- KILLS (acessível via match do usuário)
create policy "users_own_kills" on public.kills
  for all using (
    exists (
      select 1 from public.matches m
      where m.id = match_id and m.user_id = auth.uid()
    )
  );

-- CLIPS
create policy "users_own_clips" on public.clips
  for all using (auth.uid() = user_id);

-- ============================================================
-- STORAGE BUCKET: demos
-- ============================================================

-- Cria o bucket (pode ignorar erro se já existe)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'demos',
  'demos',
  false,          -- privado (não acessível publicamente)
  524288000,      -- 500MB em bytes
  array['application/octet-stream']
)
on conflict (id) do nothing;

-- Política: usuário faz upload apenas na própria pasta (user_id/...)
create policy "users_upload_own_demos" on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'demos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Política: usuário lê apenas seus próprios arquivos
create policy "users_read_own_demos" on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'demos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Política: usuário deleta apenas seus próprios arquivos
create policy "users_delete_own_demos" on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'demos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ============================================================
-- BUCKET: clips (para vídeos gerados)
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'clips',
  'clips',
  false,
  2147483648,  -- 2GB
  array['video/mp4', 'video/webm']
)
on conflict (id) do nothing;

create policy "users_read_own_clips" on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'clips'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Permite que o backend (service role) escreva clipes
create policy "service_write_clips" on storage.objects
  for insert
  to service_role
  with check (bucket_id = 'clips');

-- ============================================================
-- CONCLUÍDO!
-- Agora você pode testar o upload de .dem na aplicação.
-- ============================================================
