import React, { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AcademyView } from './components/AcademyView';
import { SimulatorView } from './components/SimulatorView';
import { RiskToolsView } from './components/RiskToolsView';
import { KnowledgeHubView } from './components/KnowledgeHubView';
import { JournalView } from './components/JournalView';
import { COURSE_LEVELS } from './data/curriculum';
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

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('apex40_completed', JSON.stringify(completedLessons));
  }, [completedLessons]);
  useEffect(() => {
    localStorage.setItem('apex40_quizzes', JSON.stringify(quizScores));
  }, [quizScores]);
  useEffect(() => {
    localStorage.setItem('apex40_paper_cash', JSON.stringify(paperCash));
  }, [paperCash]);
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

  // Check backend health
  useEffect(() => {
    const check = () => {
      fetch('/api/health')
        .then((r) => setBackendOnline(r.ok))
        .catch(() => setBackendOnline(false));
    };
    check();
    const id = setInterval(check, 15000);
    return () => clearInterval(id);
  }, []);

  const allLessons = COURSE_LEVELS.flatMap((l) => l.lessons);
  const totalXp =
    allLessons
      .filter((l) => completedLessons.includes(l.id))
      .reduce((s, l) => s + l.xp, 0) +
    Object.values(quizScores).filter((sc) => sc >= 70).length * 150;

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const saveQuizScore = (levelId: string, scorePct: number) => {
    setQuizScores((prev) => ({
      ...prev,
      [levelId]: Math.max(prev[levelId] || 0, scorePct),
    }));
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
  };

  const paperEquity =
    paperCash + positions.reduce((s, p) => s + p.marginUsed, 0);

  return (
    <div className="min-h-screen flex bg-[#090d16] text-slate-100">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        totalXp={totalXp}
        completedCount={completedLessons.length}
        totalLessons={allLessons.length}
        backendOnline={backendOnline}
      />

      <main className="flex-1 min-w-0 p-5 lg:p-7 overflow-y-auto">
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
            onAddEntry={(entry) => setJournalEntries((prev) => [entry, ...prev])}
            onDeleteEntry={(id) =>
              setJournalEntries((prev) => prev.filter((e) => e.id !== id))
            }
          />
        )}
      </main>
    </div>
  );
}
