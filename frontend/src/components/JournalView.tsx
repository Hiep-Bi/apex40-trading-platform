import React, { useMemo, useState } from 'react';
import { Plus, Trash2, BookOpenCheck, TrendingUp, AlertTriangle, Award } from 'lucide-react';
import { JournalEntry } from '../types';

const MISTAKE_OPTIONS = [
  'Không có lỗi (Tuân thủ 100%)',
  'FOMO mua đuổi xa nền giá',
  'Không đặt Stop-Loss cứng',
  'Chốt lời quá non do sợ hãi',
  'Dời Stop-Loss xa hơn (Gồng lỗ)',
  'Vào khối lượng quá lớn (>2% rủi ro)',
  'Giao dịch trả thù (Revenge)',
];

interface JournalViewProps {
  entries: JournalEntry[];
  onAddEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  onAddEntry,
  onDeleteEntry,
}) => {
  const [symbol, setSymbol] = useState('FPT');
  const [market, setMarket] = useState('Chứng khoán VN');
  const [side, setSide] = useState<'LONG' | 'SHORT'>('LONG');
  const [setup, setSetup] = useState('Pullback EMA 20 + Volume cạn');
  const [entryPrice, setEntryPrice] = useState('130000');
  const [stopLoss, setStopLoss] = useState('124000');
  const [exitPrice, setExitPrice] = useState('145000');
  const [riskAmount, setRiskAmount] = useState('200');
  const [emotion, setEmotion] = useState<JournalEntry['emotion']>('Bình tĩnh & Kỷ luật');
  const [mistakes, setMistakes] = useState<string[]>(['Không có lỗi (Tuân thủ 100%)']);
  const [lessonLearned, setLessonLearned] = useState('');

  const stats = useMemo(() => {
    const total = entries.length;
    if (total === 0) {
      return { total: 0, winRate: 0, profitFactor: 0, avgR: 0, totalPnl: 0, topMistake: 'Chưa có', cumR: [0] };
    }
    const wins = entries.filter((e) => e.pnl > 0);
    const losses = entries.filter((e) => e.pnl < 0);
    const grossWin = wins.reduce((s, e) => s + e.pnl, 0);
    const grossLoss = Math.abs(losses.reduce((s, e) => s + e.pnl, 0));
    const profitFactor = grossLoss > 0 ? grossWin / grossLoss : grossWin > 0 ? 99 : 0;
    const avgR = entries.reduce((s, e) => s + e.rMultiple, 0) / total;
    const totalPnl = entries.reduce((s, e) => s + e.pnl, 0);

    const mCounts: Record<string, number> = {};
    for (const e of entries) {
      for (const m of e.mistakes) {
        if (!m.startsWith('Không có lỗi')) mCounts[m] = (mCounts[m] || 0) + 1;
      }
    }
    const topMistake =
      Object.entries(mCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Kỷ luật tốt — Chưa lặp lỗi!';

    const ordered = [...entries].reverse();
    let acc = 0;
    const cumR = [0, ...ordered.map((e) => Number((acc += e.rMultiple).toFixed(2)))];
    return {
      total,
      winRate: (wins.length / total) * 100,
      profitFactor,
      avgR,
      totalPnl,
      topMistake,
      cumR,
    };
  }, [entries]);

  const toggleMistake = (m: string) => {
    setMistakes((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const ep = parseFloat(entryPrice) || 0;
    const sl = parseFloat(stopLoss) || 0;
    const ex = parseFloat(exitPrice) || 0;
    const risk = parseFloat(riskAmount) || 100;
    const riskDist = Math.abs(ep - sl);
    const diff = side === 'LONG' ? ex - ep : ep - ex;
    const rMult = riskDist > 0 ? Number((diff / riskDist).toFixed(2)) : 0;
    const pnl = Number((rMult * risk).toFixed(2));

    onAddEntry({
      id: `jrn-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      symbol: symbol.toUpperCase(),
      market,
      side,
      setup,
      entryPrice: ep,
      stopLoss: sl,
      exitPrice: ex,
      riskAmount: risk,
      pnl,
      rMultiple: rMult,
      emotion,
      mistakes: mistakes.length ? mistakes : ['Không có lỗi (Tuân thủ 100%)'],
      lessonLearned: lessonLearned.trim() || 'Tuân thủ kế hoạch giao dịch.',
    });
    setLessonLearned('');
  };

  const minR = Math.min(...stats.cumR, -1);
  const maxR = Math.max(...stats.cumR, 2);

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="text-[11px] text-slate-400">Tổng Số Lệnh</div>
          <div className="text-xl font-bold font-mono text-white mt-1">{stats.total}</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="text-[11px] text-slate-400">Tỷ Lệ Thắng (Win Rate)</div>
          <div className="text-xl font-bold font-mono text-sky-400 mt-1">{stats.winRate.toFixed(1)}%</div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="text-[11px] text-slate-400">Kỳ Vọng TB (Expectancy)</div>
          <div className={`text-xl font-bold font-mono mt-1 ${stats.avgR >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {stats.avgR >= 0 ? '+' : ''}{stats.avgR.toFixed(2)}R
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="text-[11px] text-slate-400">Profit Factor</div>
          <div className="text-xl font-bold font-mono text-amber-300 mt-1">
            {stats.profitFactor >= 99 ? '∞' : stats.profitFactor.toFixed(2)}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800 col-span-2 lg:col-span-1">
          <div className="text-[11px] text-slate-400 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Lỗi Hay Gặp Nhất
          </div>
          <div className="text-xs font-bold text-rose-300 mt-1.5 line-clamp-2">{stats.topMistake}</div>
        </div>
      </div>

      {/* Form + Equity Curve */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Add Trade Form */}
        <form onSubmit={handleCreate} className="xl:col-span-5 p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-3.5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4 text-emerald-400" /> Ghi Nhật Ký Lệnh Mới
          </h2>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Mã tài sản</label>
              <input value={symbol} onChange={(e) => setSymbol(e.target.value)} required className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white" />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Thị trường</label>
              <select value={market} onChange={(e) => setMarket(e.target.value)} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white">
                <option>Chứng khoán VN</option>
                <option>Phái sinh VN30</option>
                <option>Chứng khoán Mỹ</option>
                <option>Crypto</option>
                <option>Vàng / Forex</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Chiều</label>
              <select value={side} onChange={(e) => setSide(e.target.value as 'LONG' | 'SHORT')} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white">
                <option value="LONG">LONG (Mua)</option>
                <option value="SHORT">SHORT (Bán khống)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Giá vào</label>
              <input type="number" step="any" value={entryPrice} onChange={(e) => setEntryPrice(e.target.value)} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white" />
            </div>
            <div>
              <label className="block text-[11px] text-rose-400 mb-1">Stop-Loss</label>
              <input type="number" step="any" value={stopLoss} onChange={(e) => setStopLoss(e.target.value)} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white" />
            </div>
            <div>
              <label className="block text-[11px] text-emerald-400 mb-1">Giá thoát</label>
              <input type="number" step="any" value={exitPrice} onChange={(e) => setExitPrice(e.target.value)} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white" />
            </div>
            <div>
              <label className="block text-[11px] text-amber-400 mb-1">1R ($)</label>
              <input type="number" value={riskAmount} onChange={(e) => setRiskAmount(e.target.value)} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Mô hình / Setup vào lệnh</label>
              <input value={setup} onChange={(e) => setSetup(e.target.value)} className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white" />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Trạng thái tâm lý</label>
              <select value={emotion} onChange={(e) => setEmotion(e.target.value as JournalEntry['emotion'])} className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white">
                <option>Bình tĩnh & Kỷ luật</option>
                <option>FOMO (Sợ bỏ lỡ)</option>
                <option>Sợ hãi / Chốt non</option>
                <option>Trả thù (Revenge)</option>
                <option>Quá tự tin</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1.5">Gắn thẻ lỗi tâm lý / kỷ luật</label>
            <div className="flex flex-wrap gap-1.5">
              {MISTAKE_OPTIONS.map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => toggleMistake(m)}
                  className={`px-2 py-1 rounded-lg text-[11px] border transition ${
                    mistakes.includes(m)
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Bài học rút ra sau lệnh này</label>
            <textarea
              rows={2}
              value={lessonLearned}
              onChange={(e) => setLessonLearned(e.target.value)}
              placeholder="Lệnh này mình đã làm tốt điều gì và cần sửa điều gì lần sau?"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-emerald-500"
            />
          </div>

          <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5">
            <Plus className="w-4 h-4" /> Lưu Vào Nhật Ký & Tự Tính R-Multiple
          </button>
        </form>

        {/* Cumulative R Chart + Entries List */}
        <div className="xl:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Đường Cong Hiệu Suất Tích Lũy (Tính Bằng R)
                </h3>
                <p className="text-[11px] text-slate-400">Chuyên gia đánh giá bản thân bằng tổng R kiếm được, không bị nhiễu bởi quy mô vốn</p>
              </div>
              <span className="font-mono text-sm font-extrabold text-emerald-400">
                Tổng: {stats.cumR[stats.cumR.length - 1] >= 0 ? '+' : ''}
                {stats.cumR[stats.cumR.length - 1]}R
              </span>
            </div>

            <svg viewBox="0 0 600 170" className="w-full h-44 bg-slate-950 rounded-xl border border-slate-800">
              {(() => {
                const zeroY = 145 - ((0 - minR) / Math.max(maxR - minR, 0.1)) * 125;
                const pts = stats.cumR
                  .map((val, i) => {
                    const x = 30 + (i / Math.max(stats.cumR.length - 1, 1)) * 545;
                    const y = 145 - ((val - minR) / Math.max(maxR - minR, 0.1)) * 125;
                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <>
                    <line x1="30" y1={zeroY} x2="575" y2={zeroY} stroke="#475569" strokeDasharray="4 4" />
                    <text x="24" y={zeroY + 4} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="monospace">0R</text>
                    <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points={pts} />
                    {stats.cumR.map((val, i) => {
                      const x = 30 + (i / Math.max(stats.cumR.length - 1, 1)) * 545;
                      const y = 145 - ((val - minR) / Math.max(maxR - minR, 0.1)) * 125;
                      return <circle key={i} cx={x} cy={y} r="3.5" fill={val >= 0 ? '#10b981' : '#f43f5e'} />;
                    })}
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" /> Lịch Sử Ghi Chép ({entries.length} lệnh)
            </h3>
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {entries.map((entry) => (
                <div key={entry.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-white">{entry.symbol}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${entry.side === 'LONG' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {entry.side}
                      </span>
                      <span className="text-[11px] text-slate-400">{entry.market} • {entry.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-sm font-extrabold ${entry.rMultiple >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {entry.rMultiple >= 0 ? '+' : ''}{entry.rMultiple}R ({entry.pnl >= 0 ? '+' : ''}${entry.pnl})
                      </span>
                      <button
                        onClick={() => onDeleteEntry(entry.id)}
                        className="text-slate-500 hover:text-rose-400"
                        title="Xóa bản ghi"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300">
                    <strong>Setup:</strong> {entry.setup} • <strong>Tâm lý:</strong> {entry.emotion}
                  </div>
                  <div className="text-xs text-slate-400 italic">"{entry.lessonLearned}"</div>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.mistakes.map((m) => (
                      <span key={m} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
