import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Dice5,
  TrendingUp,
  PieChart,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

type RiskTab = 'sizing' | 'montecarlo' | 'dca' | 'portfolio';

export const RiskToolsView: React.FC = () => {
  const [tab, setTab] = useState<RiskTab>('sizing');

  // 1. Position Sizing State
  const [capital, setCapital] = useState(200_000_000);
  const [currencyMode, setCurrencyMode] = useState<'VND' | 'USD'>('VND');
  const [riskPct, setRiskPct] = useState(1.0);
  const [entryPrice, setEntryPrice] = useState(130_000);
  const [stopPrice, setStopPrice] = useState(122_000);
  const [targetPrice, setTargetPrice] = useState(154_000);
  const [leverage, setLeverage] = useState(1);

  const riskAmount = (capital * riskPct) / 100;
  const riskPerUnit = Math.abs(entryPrice - stopPrice);
  const rawUnits = riskPerUnit > 0 ? riskAmount / riskPerUnit : 0;
  const recommendedUnits =
    currencyMode === 'VND' ? Math.floor(rawUnits / 100) * 100 : Number(rawUnits.toFixed(4));
  const positionValue = recommendedUnits * entryPrice;
  const marginNeeded = positionValue / leverage;
  const rewardPerUnit = Math.abs(targetPrice - entryPrice);
  const rrRatio = riskPerUnit > 0 ? rewardPerUnit / riskPerUnit : 0;
  const estProfit = recommendedUnits * rewardPerUnit;
  const isLong = entryPrice >= stopPrice;
  const liqPrice =
    leverage > 1
      ? isLong
        ? entryPrice * (1 - 0.9 / leverage)
        : entryPrice * (1 + 0.9 / leverage)
      : null;

  // 2. Expectancy & Monte Carlo State
  const [mcWinRate, setMcWinRate] = useState(45);
  const [mcRR, setMcRR] = useState(2.5);
  const [mcRiskPct, setMcRiskPct] = useState(1.5);
  const [mcStartCap, setMcStartCap] = useState(10000);
  const [mcSeed, setMcSeed] = useState(1);

  const mcData = useMemo(() => {
    const w = mcWinRate / 100;
    const expectancyR = w * mcRR - (1 - w) * 1;
    const breakevenWinPct = (1 / (1 + mcRR)) * 100;
    const fullKelly = Math.max(0, (w - (1 - w) / mcRR) * 100);

    // Run 5 simulated paths of 100 trades
    const paths: number[][] = [];
    let maxDDWorst = 0;
    let avgEnding = 0;

    for (let p = 0; p < 5; p++) {
      let eq = mcStartCap;
      let peak = eq;
      const series = [eq];
      for (let t = 1; t <= 100; t++) {
        const s = Math.sin((mcSeed * 1000 + p * 137 + t * 29) * 12.9898) * 43758.5453;
        const rnd = s - Math.floor(s);
        const riskUsd = eq * (mcRiskPct / 100);
        if (rnd < w) eq += riskUsd * mcRR;
        else eq -= riskUsd;
        eq = Math.max(eq, 0);
        if (eq > peak) peak = eq;
        const dd = peak > 0 ? ((peak - eq) / peak) * 100 : 0;
        if (dd > maxDDWorst) maxDDWorst = dd;
        series.push(eq);
      }
      avgEnding += eq;
      paths.push(series);
    }
    avgEnding /= 5;
    const allVals = paths.flat();
    const minVal = Math.min(...allVals);
    const maxVal = Math.max(...allVals, mcStartCap * 1.1);
    return { expectancyR, breakevenWinPct, fullKelly, paths, maxDDWorst, avgEnding, minVal, maxVal };
  }, [mcWinRate, mcRR, mcRiskPct, mcStartCap, mcSeed]);

  // 3. Compound Interest & DCA State
  const [dcaInit, setDcaInit] = useState(50_000_000);
  const [dcaMonthly, setDcaMonthly] = useState(5_000_000);
  const [dcaCagr, setDcaCagr] = useState(12);
  const [dcaYears, setDcaYears] = useState(15);

  const dcaResult = useMemo(() => {
    const r = dcaCagr / 100 / 12;
    const rows: { year: number; contributed: number; total: number }[] = [];
    let bal = dcaInit;
    let contrib = dcaInit;
    for (let y = 1; y <= dcaYears; y++) {
      for (let m = 0; m < 12; m++) {
        bal = bal * (1 + r) + dcaMonthly;
        contrib += dcaMonthly;
      }
      rows.push({ year: y, contributed: Math.round(contrib), total: Math.round(bal) });
    }
    const last = rows[rows.length - 1] || { contributed: dcaInit, total: dcaInit };
    return { rows, totalContributed: last.contributed, finalTotal: last.total, profit: last.total - last.contributed };
  }, [dcaInit, dcaMonthly, dcaCagr, dcaYears]);

  // 4. Portfolio Allocation State
  const [portTotal, setPortTotal] = useState(500_000_000);
  const [wCore, setWCore] = useState(60);
  const [wSat, setWSat] = useState(25);
  const [wCash, setWCash] = useState(15);
  const sumW = wCore + wSat + wCash;

  const fmtMoney = (v: number, mode: 'VND' | 'USD' = currencyMode) =>
    mode === 'VND'
      ? `${Math.round(v).toLocaleString('vi-VN')} đ`
      : `$${v.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

  return (
    <div className="space-y-5">
      {/* Tab Switcher */}
      <div className="flex gap-2 p-2 rounded-2xl bg-[#0d1321] border border-slate-800 overflow-x-auto no-scrollbar">
        {[
          { id: 'sizing', label: '1. Position Sizing', icon: Calculator },
          { id: 'montecarlo', label: '2. Monte Carlo 100 Lệnh', icon: Dice5 },
          { id: 'dca', label: '3. Lãi Kép & DCA', icon: TrendingUp },
          { id: 'portfolio', label: '4. Core – Satellite', icon: PieChart },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as RiskTab)}
              className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                active
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: POSITION SIZING */}
      {tab === 'sizing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Máy Tính Position Sizing (Quy tắc 1%–2%)</h2>
              <div className="flex gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
                {(['VND', 'USD'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setCurrencyMode(m);
                      if (m === 'VND') {
                        setCapital(200_000_000);
                        setEntryPrice(130_000);
                        setStopPrice(122_000);
                        setTargetPrice(154_000);
                      } else {
                        setCapital(10_000);
                        setEntryPrice(100);
                        setStopPrice(94);
                        setTargetPrice(118);
                      }
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-bold ${
                      currencyMode === m ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    {m} {m === 'VND' ? '(Lô 100)' : '(US/Crypto)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Tổng vốn tài khoản ({currencyMode})</label>
                <input
                  type="number"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">% Rủi ro mỗi lệnh (Khuyên: 1%–2%)</label>
                <input
                  type="number"
                  step="0.25"
                  value={riskPct}
                  onChange={(e) => setRiskPct(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Giá vào lệnh (Entry)</label>
                <input
                  type="number"
                  value={entryPrice}
                  onChange={(e) => setEntryPrice(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-rose-400 mb-1">Giá cắt lỗ (Stop-Loss)</label>
                <input
                  type="number"
                  value={stopPrice}
                  onChange={(e) => setStopPrice(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-emerald-400 mb-1">Giá chốt lời (Take-Profit)</label>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Đòn bẩy (Leverage: {leverage}x)</label>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={leverage}
                  onChange={(e) => setLeverage(Number(e.target.value))}
                  className="w-full mt-2 accent-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white">Kết Quả Khuyến Nghị Chuẩn Quỹ Đầu Tư</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="text-xs text-emerald-300">Khối Lượng Tối Đa Được Mua</div>
                <div className="text-2xl font-extrabold font-mono text-white mt-1">
                  {recommendedUnits.toLocaleString()} {currencyMode === 'VND' ? 'cp' : 'đơn vị'}
                </div>
                {currencyMode === 'VND' && (
                  <div className="text-[11px] text-emerald-300/80 mt-1">Đã tự động làm tròn lô chẵn 100 HOSE/HNX</div>
                )}
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-400">Tỷ lệ Lợi Nhuận / Rủi Ro (R:R)</div>
                <div className={`text-2xl font-extrabold font-mono mt-1 ${rrRatio >= 2 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  1 : {rrRatio.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  {rrRatio >= 2 ? 'Đạt chuẩn chuyên gia (≥ 1:2)' : 'R:R hơi thấp — cân nhắc điểm vào tốt hơn'}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Tổng giá trị vị thế:</span>
                <span className="font-mono font-bold text-white">{fmtMoney(positionValue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tiền ký quỹ cần ({leverage}x):</span>
                <span className="font-mono text-sky-400 font-semibold">{fmtMoney(marginNeeded)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Số tiền mất tối đa nếu chạm SL (1R):</span>
                <span className="font-mono text-rose-400 font-bold">-{fmtMoney(recommendedUnits * riskPerUnit)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Lợi nhuận kỳ vọng nếu chạm TP:</span>
                <span className="font-mono text-emerald-400 font-bold">+{fmtMoney(estProfit)}</span>
              </div>
              {liqPrice && (
                <div className="flex justify-between pt-2 border-t border-slate-800">
                  <span className="text-amber-300 font-semibold">Giá Thanh Lý Ước Tính (Liquidation):</span>
                  <span className="font-mono text-rose-400 font-extrabold">{fmtMoney(liqPrice)}</span>
                </div>
              )}
            </div>

            {riskPct > 2 && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>
                  Cảnh báo: Bạn đang đặt rủi ro {riskPct}%/lệnh. Chuỗi 5 lệnh thua liên tiếp sẽ làm tài khoản sụt giảm mạnh — hãy giữ ≤ 2% để bảo toàn vốn!
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MONTE CARLO & EXPECTANCY */}
      {tab === 'montecarlo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white">Mô Phỏng Xác Suất 100 Lệnh (Monte Carlo)</h2>
            <p className="text-xs text-slate-400">
              Thử đặt Tỷ lệ thắng chỉ 45% nhưng R:R = 1:2.5 để thấy tận mắt vì sao chuyên gia KHÔNG CẦN thắng 100% lệnh vẫn nhân tài khoản!
            </p>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Tỷ lệ thắng (Win Rate)</span>
                <span className="font-mono font-bold text-emerald-400">{mcWinRate}%</span>
              </div>
              <input type="range" min={20} max={85} value={mcWinRate} onChange={(e) => setMcWinRate(Number(e.target.value))} className="w-full accent-emerald-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Tỷ lệ R:R trung bình (Thắng bao nhiêu R)</span>
                <span className="font-mono font-bold text-sky-400">1 : {mcRR}</span>
              </div>
              <input type="range" min={0.5} max={5} step={0.1} value={mcRR} onChange={(e) => setMcRR(Number(e.target.value))} className="w-full accent-sky-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Rủi ro mỗi lệnh (% Vốn)</span>
                <span className="font-mono font-bold text-amber-400">{mcRiskPct}%</span>
              </div>
              <input type="range" min={0.5} max={10} step={0.5} value={mcRiskPct} onChange={(e) => setMcRiskPct(Number(e.target.value))} className="w-full accent-amber-500" />
            </div>

            <button
              onClick={() => setMcSeed((s) => s + 1)}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Chạy lại 5 kịch bản ngẫu nhiên mới
            </button>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Kỳ vọng mỗi lệnh (Expectancy):</span>
                <span className={`font-mono font-bold ${mcData.expectancyR > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {mcData.expectancyR >= 0 ? '+' : ''}{mcData.expectancyR.toFixed(2)}R
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Winrate hòa vốn tối thiểu:</span>
                <span className="font-mono text-slate-200">{mcData.breakevenWinPct.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Kelly tối ưu / Quarter-Kelly:</span>
                <span className="font-mono text-sky-300">
                  {mcData.fullKelly.toFixed(1)}% / {(mcData.fullKelly / 4).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Max Drawdown xấu nhất (5 nhánh):</span>
                <span className="font-mono text-rose-400">-{mcData.maxDDWorst.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Vốn TB sau 100 lệnh (từ ${mcStartCap.toLocaleString()}):</span>
                <span className="font-mono font-bold text-emerald-400">${Math.round(mcData.avgEnding).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Multi-path SVG Equity Chart */}
          <div className="lg:col-span-8 p-5 rounded-2xl bg-[#0d1321] border border-slate-800 flex flex-col justify-between">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">5 Đường Cong Tăng Trưởng Tài Khoản Qua 100 Lệnh</h3>
                <p className="text-xs text-slate-400">Cùng 1 hệ thống nhưng thứ tự thắng/thua ngẫu nhiên tạo ra độ phân tán — lý do phải giữ rủi ro nhỏ!</p>
              </div>
              {mcData.expectancyR > 0 ? (
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Hệ thống có Lợi thế (Edge &gt; 0)
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-300 text-xs font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Kỳ vọng Âm — Càng đánh càng lỗ!
                </span>
              )}
            </div>

            <div className="w-full bg-slate-950 rounded-xl border border-slate-800 p-4">
              <svg viewBox="0 0 700 300" className="w-full h-72">
                {/* Horizontal grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((g) => {
                  const y = 20 + g * 250;
                  const val = mcData.maxVal - g * (mcData.maxVal - mcData.minVal);
                  return (
                    <g key={g}>
                      <line x1="55" y1={y} x2="685" y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                      <text x="50" y={y + 4} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="monospace">
                        ${Math.round(val).toLocaleString()}
                      </text>
                    </g>
                  );
                })}
                {/* Baseline start capital */}
                {(() => {
                  const baseY =
                    270 -
                    ((mcStartCap - mcData.minVal) / Math.max(mcData.maxVal - mcData.minVal, 1)) * 250;
                  return <line x1="55" y1={baseY} x2="685" y2={baseY} stroke="#94a3b8" strokeWidth="1" strokeDasharray="5 5" />;
                })()}
                {/* 5 paths */}
                {mcData.paths.map((series, idx) => {
                  const colors = ['#10b981', '#38bdf8', '#f59e0b', '#a855f7', '#fb7185'];
                  const pts = series
                    .map((val, i) => {
                      const x = 55 + (i / 100) * 630;
                      const y =
                        270 -
                        ((val - mcData.minVal) / Math.max(mcData.maxVal - mcData.minVal, 1)) * 250;
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(' ');
                  return (
                    <polyline
                      key={idx}
                      fill="none"
                      stroke={colors[idx]}
                      strokeWidth={idx === 0 ? 2.5 : 1.8}
                      opacity={idx === 0 ? 1 : 0.8}
                      points={pts}
                    />
                  );
                })}
                <text x="370" y="294" textAnchor="middle" fill="#64748b" fontSize="11">
                  Số lệnh giao dịch (0 → 100 lệnh)
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DCA & COMPOUND */}
      {tab === 'dca' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white">Kỳ Quan Thứ 8: Lãi Kép & Tích Sản DCA</h2>
            <p className="text-xs text-slate-400">
              Mô phỏng tích sản đều đặn hàng tháng vào ETF chỉ số (VN30, S&P 500 lịch sử ~10–12%/năm) hoặc danh mục tăng trưởng.
            </p>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Số vốn ban đầu (VNĐ)</label>
              <input type="number" step={5_000_000} value={dcaInit} onChange={(e) => setDcaInit(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Góp thêm mỗi tháng (VNĐ)</label>
              <input type="number" step={1_000_000} value={dcaMonthly} onChange={(e) => setDcaMonthly(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Lợi suất kép kỳ vọng (CAGR %/năm)</span>
                <span className="font-mono font-bold text-emerald-400">{dcaCagr}%/năm</span>
              </div>
              <input type="range" min={5} max={25} step={0.5} value={dcaCagr} onChange={(e) => setDcaCagr(Number(e.target.value))} className="w-full accent-emerald-500" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Thời gian đầu tư</span>
                <span className="font-mono font-bold text-sky-400">{dcaYears} năm</span>
              </div>
              <input type="range" min={3} max={35} value={dcaYears} onChange={(e) => setDcaYears(Number(e.target.value))} className="w-full accent-sky-500" />
            </div>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-[11px] text-slate-400">Tổng Tiền Tự Góp</div>
                <div className="text-base font-bold font-mono text-slate-200 mt-1">
                  {fmtMoney(dcaResult.totalContributed, 'VND')}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="text-[11px] text-emerald-300">Lãi Kép Sinh Ra</div>
                <div className="text-base font-bold font-mono text-emerald-400 mt-1">
                  +{fmtMoney(dcaResult.profit, 'VND')}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30">
                <div className="text-[11px] text-sky-300">Tổng Tài Sản Sau {dcaYears} Năm</div>
                <div className="text-base font-extrabold font-mono text-white mt-1">
                  {fmtMoney(dcaResult.finalTotal, 'VND')}
                </div>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-4">
              <div className="flex items-end gap-1.5 h-56">
                {dcaResult.rows.map((r) => {
                  const hTot = (r.total / Math.max(dcaResult.finalTotal, 1)) * 100;
                  const hCon = (r.contributed / Math.max(r.total, 1)) * 100;
                  return (
                    <div key={r.year} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                      <div
                        className="w-full rounded-t bg-emerald-500/80 flex flex-col justify-end overflow-hidden transition-all"
                        style={{ height: `${Math.max(hTot, 4)}%` }}
                        title={`Năm ${r.year}: Tổng ${fmtMoney(r.total, 'VND')} (Góp ${fmtMoney(r.contributed, 'VND')})`}
                      >
                        <div className="w-full bg-sky-500/80" style={{ height: `${hCon}%` }} />
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 mt-1">{r.year}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-center gap-6 mt-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-sky-500/80" /> Vốn gốc tự góp</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500/80" /> Tiền đẻ ra tiền (Lãi kép)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PORTFOLIO CORE-SATELLITE */}
      {tab === 'portfolio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white">Phân Bổ Danh Mục Chuẩn Core – Satellite</h2>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tổng tài sản đầu tư (VNĐ)</label>
              <input type="number" step={10_000_000} value={portTotal} onChange={(e) => setPortTotal(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-sm text-white" />
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-300 font-semibold">Core (ETF Chỉ số VN30 / S&P 500 + Bluechip)</span>
                  <span className="font-mono font-bold text-white">{wCore}%</span>
                </div>
                <input type="range" min={0} max={100} value={wCore} onChange={(e) => setWCore(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-sky-300 font-semibold">Satellite (Swing Trading Cổ phiếu tăng trưởng / Crypto Spot)</span>
                  <span className="font-mono font-bold text-white">{wSat}%</span>
                </div>
                <input type="range" min={0} max={100} value={wSat} onChange={(e) => setWSat(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-amber-300 font-semibold">Đệm Phòng Thủ (Tiền mặt, Vàng, Trái phiếu)</span>
                  <span className="font-mono font-bold text-white">{wCash}%</span>
                </div>
                <input type="range" min={0} max={100} value={wCash} onChange={(e) => setWCash(Number(e.target.value))} className="w-full accent-amber-500" />
              </div>
            </div>

            {sumW !== 100 && (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-xs text-amber-200">
                Tổng tỷ trọng hiện tại là <strong>{sumW}%</strong> (hãy điều chỉnh về đúng 100%).
              </div>
            )}
          </div>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white">Chi Tiết Phân Bổ Vốn & Đánh Giá</h3>
            <div className="space-y-3">
              {[
                { name: 'Lõi Bền Vững (Core)', pct: wCore, color: 'bg-emerald-500', desc: 'Tích sản 5–15 năm: E1VFVN30, FUEVFVND, VOO/SPY, FPT, VCB' },
                { name: 'Vệ Tinh Chủ Động (Satellite)', pct: wSat, color: 'bg-sky-500', desc: 'Swing Trading có Stop-Loss chặt, rủi ro tối đa 1%/lệnh' },
                { name: 'Quỹ Phòng Thủ & Cơ Hội', pct: wCash, color: 'bg-amber-500', desc: 'Giữ tâm lý vững và sẵn đạn mua gom khi thị trường sập mạnh' },
              ].map((row) => (
                <div key={row.name} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{row.name}</span>
                    <span className="font-mono font-bold text-emerald-300">
                      {fmtMoney((portTotal * row.pct) / Math.max(sumW, 1), 'VND')} ({row.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden my-2">
                    <div className={`h-full ${row.color}`} style={{ width: `${Math.min(100, (row.pct / Math.max(sumW, 1)) * 100)}%` }} />
                  </div>
                  <div className="text-xs text-slate-400">{row.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
