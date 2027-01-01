import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ClosedTrade, JournalEntry, PaperPosition } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

export const isSupabaseEnabled = Boolean(supabaseUrl && supabaseKey);

export const supabase: SupabaseClient | null = isSupabaseEnabled
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export interface CloudUserState {
  paperCash: number;
  completedLessons: string[];
  quizScores: Record<string, number>;
  positions: PaperPosition[];
  closedTrades: ClosedTrade[];
  journalEntries: JournalEntry[];
}

export async function loadCloudState(userId: string): Promise<Partial<CloudUserState> | null> {
  if (!supabase) return null;
  const [profRes, lesRes, quizRes, posRes, trdRes, jrnRes] = await Promise.all([
    supabase.from('user_profiles').select('paper_cash').eq('user_id', userId).maybeSingle(),
    supabase.from('lesson_progress').select('lesson_id').eq('user_id', userId),
    supabase.from('quiz_attempts').select('level_id, best_score').eq('user_id', userId),
    supabase.from('paper_positions').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('paper_trades').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(100),
    supabase.from('journal_entries').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(150),
  ]);

  // Ensure profile row exists for newly signed up users
  if (!profRes.data) {
    await supabase.from('user_profiles').upsert({ user_id: userId, paper_cash: 100000 }, { onConflict: 'user_id' });
  }

  const quizScores: Record<string, number> = {};
  for (const row of quizRes.data || []) {
    quizScores[row.level_id] = row.best_score;
  }

  const positions: PaperPosition[] = (posRes.data || []).map((r) => ({
    id: r.id,
    symbol: r.symbol,
    display: r.display,
    currency: r.currency,
    side: r.side,
    orderType: r.order_type,
    qty: Number(r.qty),
    entryPrice: Number(r.entry_price),
    leverage: Number(r.leverage),
    stopLoss: r.stop_loss !== null ? Number(r.stop_loss) : undefined,
    takeProfit: r.take_profit !== null ? Number(r.take_profit) : undefined,
    trailingStopPct: r.trailing_stop_pct !== null ? Number(r.trailing_stop_pct) : undefined,
    highestSinceEntry: Number(r.highest_since_entry),
    lowestSinceEntry: Number(r.lowest_since_entry),
    marginUsed: Number(r.margin_used),
    openedAt: r.opened_at,
  }));

  const closedTrades: ClosedTrade[] = (trdRes.data || []).map((r) => ({
    id: r.id,
    symbol: r.symbol,
    display: r.display,
    currency: r.currency,
    side: r.side,
    orderType: r.order_type,
    qty: Number(r.qty),
    entryPrice: Number(r.entry_price),
    exitPrice: Number(r.exit_price),
    leverage: Number(r.leverage),
    pnl: Number(r.pnl),
    pnlPct: Number(r.pnl_pct),
    rMultiple: r.r_multiple !== null ? Number(r.r_multiple) : undefined,
    exitReason: r.exit_reason,
    openedAt: r.opened_at,
    closedAt: r.closed_at,
  }));

  const journalEntries: JournalEntry[] = (jrnRes.data || []).map((r) => ({
    id: r.id,
    date: r.trade_date,
    symbol: r.symbol,
    market: r.market,
    side: r.side,
    setup: r.setup,
    entryPrice: Number(r.entry_price),
    stopLoss: Number(r.stop_loss),
    exitPrice: Number(r.exit_price),
    riskAmount: Number(r.risk_amount),
    pnl: Number(r.pnl),
    rMultiple: Number(r.r_multiple),
    emotion: r.emotion,
    mistakes: r.mistakes || [],
    lessonLearned: r.lesson_learned,
  }));

  return {
    paperCash: profRes.data ? Number(profRes.data.paper_cash) : 100000,
    completedLessons: (lesRes.data || []).map((r) => r.lesson_id),
    quizScores,
    positions,
    closedTrades,
    journalEntries,
  };
}

export async function syncLessonToggle(userId: string, lessonId: string, completed: boolean) {
  if (!supabase) return;
  if (completed) {
    await supabase.from('lesson_progress').upsert({ user_id: userId, lesson_id: lessonId }, { onConflict: 'user_id,lesson_id' });
  } else {
    await supabase.from('lesson_progress').delete().eq('user_id', userId).eq('lesson_id', lessonId);
  }
}

export async function syncQuizScore(userId: string, levelId: string, bestScore: number) {
  if (!supabase) return;
  await supabase.from('quiz_attempts').upsert(
    { user_id: userId, level_id: levelId, best_score: bestScore, updated_at: new Date().toISOString() },
    { onConflict: 'user_id,level_id' }
  );
}

export async function syncPaperCash(userId: string, paperCash: number) {
  if (!supabase) return;
  await supabase.from('user_profiles').upsert(
    { user_id: userId, paper_cash: Number(paperCash.toFixed(2)), updated_at: new Date().toISOString() },
    { onConflict: 'user_id' }
  );
}

export async function syncJournalInsert(userId: string, entry: JournalEntry) {
  if (!supabase) return;
  await supabase.from('journal_entries').insert({
    user_id: userId,
    trade_date: entry.date,
    symbol: entry.symbol,
    market: entry.market,
    side: entry.side,
    setup: entry.setup,
    entry_price: entry.entryPrice,
    stop_loss: entry.stopLoss,
    exit_price: entry.exitPrice,
    risk_amount: entry.riskAmount,
    pnl: entry.pnl,
    r_multiple: entry.rMultiple,
    emotion: entry.emotion,
    mistakes: entry.mistakes,
    lesson_learned: entry.lessonLearned,
  });
}

export async function syncJournalDelete(userId: string, id: string) {
  if (!supabase) return;
  // Ignore non-UUID local sample ids
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  await supabase.from('journal_entries').delete().eq('user_id', userId).eq('id', id);
}
