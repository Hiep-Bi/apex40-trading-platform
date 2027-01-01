-- ============================================================================
-- APEX 40 Trading Academy & Platform — Initial Supabase Postgres Schema
-- Follows Supabase Postgres Best Practices:
--   • Row-Level Security (RLS) enabled on EVERY table in public schema
--   • (select auth.uid()) initPlan caching in every ownership policy
--   • Explicit TO authenticated / TO anon clauses (no deprecated auth.role())
--   • Both USING and WITH CHECK on every UPDATE policy
--   • Exact numeric types for financial values, timestamptz for timestamps
--   • B-tree indexes on all RLS filter & sort columns
-- ============================================================================

-- 1. User Profiles & Paper Account Cash Balance
create table if not exists public.user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  paper_cash numeric(18, 2) not null default 100000.00,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Completed Academy Lessons
create table if not exists public.lesson_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- 3. Level Quiz Best Scores
create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  level_id text not null,
  best_score integer not null check (best_score >= 0 and best_score <= 100),
  updated_at timestamptz not null default now(),
  unique (user_id, level_id)
);

-- 4. Open Paper Trading Positions
create table if not exists public.paper_positions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  symbol text not null,
  display text not null,
  currency text not null,
  side text not null check (side in ('BUY', 'SELL')),
  order_type text not null,
  qty numeric(18, 6) not null check (qty > 0),
  entry_price numeric(18, 4) not null check (entry_price > 0),
  leverage numeric(6, 2) not null default 1 check (leverage >= 1),
  stop_loss numeric(18, 4),
  take_profit numeric(18, 4),
  trailing_stop_pct numeric(6, 2),
  highest_since_entry numeric(18, 4) not null,
  lowest_since_entry numeric(18, 4) not null,
  margin_used numeric(18, 2) not null,
  opened_at text not null,
  created_at timestamptz not null default now()
);

-- 5. Closed Paper Trading History
create table if not exists public.paper_trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  symbol text not null,
  display text not null,
  currency text not null,
  side text not null check (side in ('BUY', 'SELL')),
  order_type text not null,
  qty numeric(18, 6) not null,
  entry_price numeric(18, 4) not null,
  exit_price numeric(18, 4) not null,
  leverage numeric(6, 2) not null default 1,
  pnl numeric(18, 2) not null,
  pnl_pct numeric(10, 2) not null,
  r_multiple numeric(8, 2),
  exit_reason text not null,
  opened_at text not null,
  closed_at text not null,
  created_at timestamptz not null default now()
);

-- 6. Trading Journal & Psychology Tracker
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  trade_date date not null default current_date,
  symbol text not null,
  market text not null,
  side text not null check (side in ('LONG', 'SHORT')),
  setup text not null,
  entry_price numeric(18, 4) not null,
  stop_loss numeric(18, 4) not null,
  exit_price numeric(18, 4) not null,
  risk_amount numeric(18, 2) not null,
  pnl numeric(18, 2) not null,
  r_multiple numeric(8, 2) not null,
  emotion text not null,
  mistakes text[] not null default '{}',
  lesson_learned text not null,
  created_at timestamptz not null default now()
);

-- 7. Scraped Internet Knowledge & News Articles (Read-only for clients, written by backend scraper)
create table if not exists public.knowledge_articles (
  id text primary key,
  source_id text not null,
  source_name text not null,
  category text not null,
  language text not null default 'vi',
  title text not null,
  url text not null,
  published_at text,
  scraped_at timestamptz not null default now(),
  summary text not null,
  content text not null,
  tags text[] not null default '{}'
);

-- ============================================================================
-- Indexes (Essential for RLS performance & fast sorting)
-- ============================================================================
create index if not exists idx_lesson_progress_user_id on public.lesson_progress (user_id);
create index if not exists idx_quiz_attempts_user_id on public.quiz_attempts (user_id);
create index if not exists idx_paper_positions_user_id on public.paper_positions (user_id, created_at desc);
create index if not exists idx_paper_trades_user_id on public.paper_trades (user_id, created_at desc);
create index if not exists idx_journal_entries_user_id on public.journal_entries (user_id, trade_date desc, created_at desc);
create index if not exists idx_knowledge_articles_category_scraped on public.knowledge_articles (category, scraped_at desc);

-- ============================================================================
-- Enable Row-Level Security (RLS) on ALL public tables
-- ============================================================================
alter table public.user_profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.paper_positions enable row level security;
alter table public.paper_trades enable row level security;
alter table public.journal_entries enable row level security;
alter table public.knowledge_articles enable row level security;

-- ============================================================================
-- Explicit Data API Role Grants
-- ============================================================================
grant usage on schema public to anon, authenticated;

grant select on public.knowledge_articles to anon, authenticated;

grant select, insert, update, delete on
  public.user_profiles,
  public.lesson_progress,
  public.quiz_attempts,
  public.paper_positions,
  public.paper_trades,
  public.journal_entries
to authenticated;

grant usage, select on all sequences in schema public to authenticated;

-- ============================================================================
-- RLS Policies — Strict Per-User Ownership with (select auth.uid())
-- ============================================================================

-- user_profiles
create policy "user_profiles_select_own" on public.user_profiles
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "user_profiles_insert_own" on public.user_profiles
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "user_profiles_update_own" on public.user_profiles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- lesson_progress
create policy "lesson_progress_select_own" on public.lesson_progress
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "lesson_progress_insert_own" on public.lesson_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "lesson_progress_delete_own" on public.lesson_progress
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- quiz_attempts
create policy "quiz_attempts_select_own" on public.quiz_attempts
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "quiz_attempts_insert_own" on public.quiz_attempts
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "quiz_attempts_update_own" on public.quiz_attempts
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- paper_positions
create policy "paper_positions_select_own" on public.paper_positions
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "paper_positions_insert_own" on public.paper_positions
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "paper_positions_update_own" on public.paper_positions
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "paper_positions_delete_own" on public.paper_positions
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- paper_trades
create policy "paper_trades_select_own" on public.paper_trades
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "paper_trades_insert_own" on public.paper_trades
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "paper_trades_delete_own" on public.paper_trades
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- journal_entries
create policy "journal_entries_select_own" on public.journal_entries
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "journal_entries_insert_own" on public.journal_entries
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "journal_entries_update_own" on public.journal_entries
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "journal_entries_delete_own" on public.journal_entries
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- knowledge_articles (Public read for education; writes only via backend service_role)
create policy "knowledge_articles_public_read" on public.knowledge_articles
  for select to anon, authenticated
  using (true);
