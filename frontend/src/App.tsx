import React, { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AcademyView } from './components/AcademyView';
import { SimulatorView } from './components/SimulatorView';
import { RiskToolsView } from './components/RiskToolsView';
import { KnowledgeHubView } from './components/KnowledgeHubView';
import { JournalView } from './components/JournalView';
import { AuthModal } from './components/AuthModal';
import { COURSE_LEVELS } from './data/curriculum';
import {
  isSupabaseEnabled,
  loadCloudState,
  supabase,
  syncJournalDelete,
  syncJournalInsert,
  syncLessonToggle,
  syncPaperCash,
  syncQuizScore,
} from './lib/supabase';
import {
  ClosedTrade,
  JournalEntry,
  NavTab,
  PaperPosition,
  PendingOrder,
} from './types';

const SAMPLE_JOURNAL: JournalEntry[] = [
  {
    id: 'sample-1',
    date: '2026-12-18',
    symbol: 'FPT',
    market: 'Chứng khoán VN',
    side: 'LONG',
    setup: 'Breakout mô hình Cốc Tay Cầm + Volume > 1.8x TB',
    entryPrice: 128000,
    stopLoss: 122000,
    exitPrice: 143000,
    riskAmount: 200,
    pnl: 500,
    rMultiple: 2.5,
    emotion: 'Bình tĩnh & Kỷ luật',
    mistakes: ['Không có lỗi (Tuân thủ 100%)'],
    lessonLearned: 'Chờ đúng điểm Pivot cuối phiên chiều và dời Trailing Stop theo EMA 20 giúp giữ trọn sóng.',
  },
  {
    id: 'sample-2',
    date: '2026-12-22',
    symbol: 'BTCUSDT',
    market: 'Crypto',
    side: 'LONG',
    setup: 'Mua đuổi nến xanh dài sau tin CPI',
    entryPrice: 96500,
    stopLoss: 94000,
    exitPrice: 94000,
    riskAmount: 200,
    pnl: -200,
    rMultiple: -1.0,
    emotion: 'FOMO (Sợ bỏ lỡ)',
    mistakes: ['FOMO mua đuổi xa nền giá'],
    lessonLearned: 'Không bao giờ mua khi giá đã cách xa EMA 20. Nhưng điểm cộng là đã đặt Stop-Loss cứng đúng 1R!',
  },
  {
    id: 'sample-3',
    date: '2026-12-28',
    symbol: 'NVDA',
    market: 'Chứng khoán Mỹ',
    side: 'LONG',
    setup: 'Pullback về hỗ trợ + Nến Hammer khung 1D',
    entryPrice: 132,
    stopLoss: 126,
    exitPrice: 145.5,
    riskAmount: 200,
    pnl: 450,
    rMultiple: 2.25,
    emotion: 'Bình tĩnh & Kỷ luật',
    mistakes: ['Không có lỗi (Tuân thủ 100%)'],
    lessonLearned: 'Kiên nhẫn đặt lệnh LO tại hỗ trợ thay vì mua đuổi giúp R:R cực kỳ đẹp.',
  },
];

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [academyInitialLevel, setAcademyInitialLevel] = useState<string>('level-1');
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    loadLS('apex40_completed', ['l1-1'])
  );
  const [quizScores, setQuizScores] = useState<Record<string, number>>(() =>
    loadLS('apex40_quizzes', {})
  );
  const [paperCash, setPaperCash] = useState<number>(() =>
    loadLS('apex40_paper_cash', 100000)
  );
  const [positions, setPositions] = useState<PaperPosition[]>(() =>
    loadLS('apex40_positions', [])
  );
  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>(() =>
    loadLS('apex40_pending', [])
  );
  const [closedTrades, setClosedTrades] = useState<ClosedTrade[]>(() =>
    loadLS('apex40_closed', [])
  );
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() =>
    loadLS('apex40_journal', SAMPLE_JOURNAL)
  );

  // Persist to localStorage & Supabase Cloud when authenticated
  useEffect(() => {
    localStorage.setItem('apex40_completed', JSON.stringify(completedLessons));
  }, [completedLessons]);
  useEffect(() => {
    localStorage.setItem('apex40_quizzes', JSON.stringify(quizScores));
  }, [quizScores]);
  useEffect(() => {
    localStorage.setItem('apex40_paper_cash', JSON.stringify(paperCash));
    if (userId) {
      syncPaperCash(userId, paperCash).catch(() => {});
    }
  }, [paperCash, userId]);
  useEffect(() => {
    localStorage.setItem('apex40_positions', JSON.stringify(positions));
  }, [positions]);
  useEffect(() => {
    localStorage.setItem('apex40_pending', JSON.stringify(pendingOrders));
  }, [pendingOrders]);
  useEffect(() => {
    localStorage.setItem('apex40_closed', JSON.stringify(closedTrades));
  }, [closedTrades]);
  useEffect(() => {
    localStorage.setItem('apex40_journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  // Supabase Auth listener & initial cloud hydration
  useEffect(() => {
    if (!supabase) return;
    let active = true;

    const hydrate = async (uid: string) => {
      try {
        const cloud = await loadCloudState(uid);
        if (!active || !cloud) return;
        if (cloud.paperCash !== undefined) setPaperCash(cloud.paperCash);
        if (cloud.completedLessons && cloud.completedLessons.length > 0) {
          setCompletedLessons(cloud.completedLessons);
        }
        if (cloud.quizScores && Object.keys(cloud.quizScores).length > 0) {
          setQuizScores(cloud.quizScores);
        }
        if (cloud.positions && cloud.positions.length > 0) setPositions(cloud.positions);
        if (cloud.closedTrades && cloud.closedTrades.length > 0) setClosedTrades(cloud.closedTrades);
        if (cloud.journalEntries && cloud.journalEntries.length > 0) {
          setJournalEntries(cloud.journalEntries);
        }
      } catch {
        // Fallback silently to localStorage if schema not migrated yet
      }
    };

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      if (data.user) {
        setUserId(data.user.id);
        setUserEmail(data.user.email ?? null);
        hydrate(data.user.id);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session?.user) {
        setUserId(session.user.id);
        setUserEmail(session.user.email ?? null);
        hydrate(session.user.id);
      } else {
        setUserId(null);
        setUserEmail(null);
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Check backend health once on load (quietly on static public hosting)
  useEffect(() => {
    const check = () => {
      fetch('/api/health')
        .then((r) => setBackendOnline(r.ok && (r.headers.get('content-type') || '').includes('application/json')))
        .catch(() => setBackendOnline(false));
    };
    check();
  }, []);

  const allLessons = COURSE_LEVELS.flatMap((l) => l.lessons);
  const totalXp =
    allLessons
      .filter((l) => completedLessons.includes(l.id))
      .reduce((s, l) => s + l.xp, 0) +
    Object.values(quizScores).filter((sc) => sc >= 70).length * 150;

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const willComplete = !prev.includes(lessonId);
      if (userId) syncLessonToggle(userId, lessonId, willComplete).catch(() => {});
      return willComplete ? [...prev, lessonId] : prev.filter((id) => id !== lessonId);
    });
  };

  const saveQuizScore = (levelId: string, scorePct: number) => {
    setQuizScores((prev) => {
      const best = Math.max(prev[levelId] || 0, scorePct);
      if (userId) syncQuizScore(userId, levelId, best).catch(() => {});
      return {
        ...prev,
        [levelId]: best,
      };
    });
  };

  const handleExportToJournal = (trade: ClosedTrade) => {
    const entry: JournalEntry = {
      id: `jrn-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      symbol: trade.display,
      market: trade.currency === 'VND' ? 'Chứng khoán VN' : trade.currency === 'USDT' ? 'Crypto' : 'Thị trường Quốc tế',
      side: trade.side === 'BUY' ? 'LONG' : 'SHORT',
      setup: `Paper Trade (${trade.orderType}) • Đóng do ${trade.exitReason}`,
      entryPrice: trade.entryPrice,
      stopLoss: trade.entryPrice * (trade.side === 'BUY' ? 0.97 : 1.03),
      exitPrice: trade.exitPrice,
      riskAmount: Math.abs(trade.pnl / (trade.rMultiple || 1)) || 200,
      pnl: trade.pnl,
      rMultiple: trade.rMultiple ?? (trade.pnl >= 0 ? 1 : -1),
      emotion: 'Bình tĩnh & Kỷ luật',
      mistakes: ['Không có lỗi (Tuân thủ 100%)'],
      lessonLearned: `Xuất tự động từ Sàn Giả Lập (${trade.openedAt} → ${trade.closedAt}).`,
    };
    setJournalEntries((prev) => [entry, ...prev]);
    if (userId) syncJournalInsert(userId, entry).catch(() => {});
  };

  const paperEquity =
    paperCash + positions.reduce((s, p) => s + p.marginUsed, 0);

  return (
    <div className="min-h-screen flex bg-transparent text-slate-100">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        totalXp={totalXp}
        completedCount={completedLessons.length}
        totalLessons={allLessons.length}
        backendOnline={backendOnline}
        supabaseEnabled={isSupabaseEnabled}
        userEmail={userEmail}
        onOpenAuth={() => setAuthModalOpen(true)}
        mobileDrawerOpen={mobileDrawerOpen}
        setMobileDrawerOpen={setMobileDrawerOpen}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        userEmail={userEmail}
        onSignOut={() => {
          supabase?.auth.signOut();
          setUserId(null);
          setUserEmail(null);
        }}
      />

      <main className="flex-1 min-w-0 pt-16 pb-24 px-3.5 sm:px-5 lg:pt-7 lg:pb-8 lg:px-7 overflow-x-hidden">
        <div className="max-w-[1440px] mx-auto">
        {activeTab === 'dashboard' && (
          <Dashboard
            completedLessons={completedLessons}
            quizScores={quizScores}
            paperEquity={paperEquity}
            journalEntries={journalEntries}
            onNavigate={setActiveTab}
            onOpenLevel={(lvlId) => {
              setAcademyInitialLevel(lvlId);
              setActiveTab('academy');
            }}
          />
        )}

        {activeTab === 'academy' && (
          <AcademyView
            initialLevelId={academyInitialLevel}
            completedLessons={completedLessons}
            quizScores={quizScores}
            onToggleComplete={toggleLessonComplete}
            onSaveQuizScore={saveQuizScore}
          />
        )}

        {activeTab === 'simulator' && (
          <SimulatorView
            paperCash={paperCash}
            setPaperCash={setPaperCash}
            positions={positions}
            setPositions={setPositions}
            pendingOrders={pendingOrders}
            setPendingOrders={setPendingOrders}
            closedTrades={closedTrades}
            setClosedTrades={setClosedTrades}
            onExportToJournal={handleExportToJournal}
          />
        )}

        {activeTab === 'risk-tools' && <RiskToolsView />}

        {activeTab === 'knowledge' && <KnowledgeHubView />}

        {activeTab === 'journal' && (
          <JournalView
            entries={journalEntries}
            onAddEntry={(entry) => {
              setJournalEntries((prev) => [entry, ...prev]);
              if (userId) syncJournalInsert(userId, entry).catch(() => {});
            }}
            onDeleteEntry={(id) => {
              setJournalEntries((prev) => prev.filter((e) => e.id !== id));
              if (userId) syncJournalDelete(userId, id).catch(() => {});
            }}
          />
        )}
        </div>
      </main>
    </div>
  );
}
