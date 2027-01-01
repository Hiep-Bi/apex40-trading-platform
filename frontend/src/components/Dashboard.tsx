import React, { useState } from 'react';
import {
  GraduationCap,
  CandlestickChart,
  Calculator,
  Globe,
  CheckCircle2,
  Circle,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  BookOpenCheck,
  Sparkles,
} from 'lucide-react';
import { COURSE_LEVELS } from '../data/curriculum';
import { JournalEntry, NavTab } from '../types';

interface DashboardProps {
  completedLessons: string[];
  quizScores: Record<string, number>;
  paperEquity: number;
  journalEntries: JournalEntry[];
  onNavigate: (tab: NavTab) => void;
  onOpenLevel: (levelId: string) => void;
}

const DAILY_CHECKLIST = [
  'Kiểm tra xu hướng thị trường chung (VN-Index, S&P 500, BTC) trên khung 1D/1W',
  'Kiểm tra lịch tin vĩ mô quan trọng hôm nay (Fed/FOMC, CPI, lãi suất, báo cáo quý)',
  'Xác định rõ điểm Stop-Loss TRƯỚC khi bấm nút đặt lệnh mua/bán',
  'Kiểm tra Position Sizing: mỗi lệnh rủi ro tối đa 1%–2% tổng vốn',
  'Tỷ lệ Lợi nhuận / Rủi ro (R:R) tối thiểu ≥ 1:2',
  'Tuyệt đối KHÔNG FOMO mua đuổi khi giá đã chạy quá xa nền tích lũy / EMA 20',
];

export const Dashboard: React.FC<DashboardProps> = ({
  completedLessons,
  quizScores,
  paperEquity,
  journalEntries,
  onNavigate,
  onOpenLevel,
}) => {
  const [checkedItems, setCheckedItems] = useState<number[]>([0, 2]);

  const totalLessons = COURSE_LEVELS.reduce((acc, lvl) => acc + lvl.lessons.length, 0);
  const progressPct = Math.round((completedLessons.length / totalLessons) * 100);
  const passedQuizzes = Object.values(quizScores).filter((s) => s >= 70).length;
  const avgR =
    journalEntries.length > 0
      ? journalEntries.reduce((s, e) => s + e.rMultiple, 0) / journalEntries.length
      : 0;

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="space-y-6">
      {/* Mentor Reality Check Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-[#0f172a] to-emerald-950/40 border border-emerald-500/25 p-6 lg:p-8">
        <div className="max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            LỜI DẶN ĐẦU TIÊN TỪ CHUYÊN GIA 40 NĂM THỰC CHIẾN
          </div>
          <h2 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight">
            Chào mừng đến với APEX 40 — Từ F0 đến Tư Duy Chuyên Gia Toàn Cầu
          </h2>
          <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
            Trước khi bắt đầu bài học đầu tiên, hãy khắc cốt ghi tâm một sự thật: trên thị trường tài chính thực,{' '}
            <strong className="text-amber-300">KHÔNG tồn tại bí kíp "đánh đâu thắng đó" 100%</strong>. Ngay cả các
            huyền thoại Phố Wall cũng chỉ đúng 45%–58% số lệnh. Bí quyết tạo ra gia tài bền vững nằm ở{' '}
            <strong className="text-emerald-300">
              Kỳ vọng Dương (Positive Expectancy) + Quản trị Rủi ro 1%–2% + Kỷ luật Thép
            </strong>
            . Platform này sẽ trang bị cho bạn toàn bộ kiến thức từ A–Z (Chứng khoán VN, Mỹ, ETF, Phái sinh, Crypto),
            sàn giả lập Paper Trading, bộ máy tính rủi ro và công cụ tự động cào tài liệu/tin tức từ internet.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={() => onNavigate('academy')}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center gap-2 transition"
            >
              <GraduationCap className="w-4 h-4" /> Bắt đầu Học Viện A–Z <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('simulator')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center gap-2 border border-slate-700 transition"
            >
              <CandlestickChart className="w-4 h-4 text-sky-400" /> Mở Sàn Giả Lập Paper Trading
            </button>
            <button
              onClick={() => onNavigate('knowledge')}
              className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold text-sm flex items-center gap-2 border border-slate-700 transition"
            >
              <Globe className="w-4 h-4 text-amber-400" /> Cào Dữ Liệu Internet Ngay
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Tiến Độ Học Viện</span>
            <GraduationCap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white">
            {completedLessons.length}/{totalLessons} bài
          </div>
          <div className="text-xs text-emerald-400 mt-1">Hoàn thành {progressPct}% • Đạt {passedQuizzes}/{COURSE_LEVELS.length} Quiz</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Tài Khoản Paper Trading</span>
            <TrendingUp className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-white">
            ${paperEquity.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <div className="text-xs text-slate-400 mt-1">Vốn giả lập khởi điểm $100,000 • Không rủi ro tiền thật</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Kỳ Vọng Nhật Ký (Avg R)</span>
            <BookOpenCheck className="w-4 h-4 text-violet-400" />
          </div>
          <div className={`text-2xl font-bold font-mono ${avgR >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {avgR >= 0 ? '+' : ''}
            {avgR.toFixed(2)}R
          </div>
          <div className="text-xs text-slate-400 mt-1">{journalEntries.length} lệnh đã ghi nhận & phân tích</div>
        </div>

        <div className="p-4 rounded-xl bg-[#0d1321] border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Quy Tắc Sống Còn</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-amber-300">1% – 2%</div>
          <div className="text-xs text-slate-400 mt-1">Mức rủi ro tối đa/lệnh • Không dùng Margin khi F0</div>
        </div>
      </div>

      {/* Main 2-col layout: 6-Level Roadmap + Pre-Trade Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 6-Level Roadmap */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Lộ Trình Đào Tạo 6 Cấp Độ (F0 → Chuyên Gia)</h3>
              <p className="text-xs text-slate-400">Học lần lượt từng cấp độ, làm Quiz kiểm tra và thực hành ngay trên Sàn Giả Lập</p>
            </div>
            <button
              onClick={() => onNavigate('academy')}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              Xem toàn bộ <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {COURSE_LEVELS.map((lvl) => {
              const doneInLvl = lvl.lessons.filter((l) => completedLessons.includes(l.id)).length;
              const quizScore = quizScores[lvl.id];
              const isFullDone = doneInLvl === lvl.lessons.length;

              return (
                <button
                  key={lvl.id}
                  onClick={() => onOpenLevel(lvl.id)}
                  className="text-left p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/40 transition group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400">
                      {lvl.badge}
                    </span>
                    {isFullDone && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="font-bold text-sm text-white group-hover:text-emerald-300 transition line-clamp-1">
                    {lvl.title}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{lvl.subtitle}</p>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800/80 text-[11px]">
                    <span className="text-slate-400">
                      Bài học: <strong className="text-slate-200">{doneInLvl}/{lvl.lessons.length}</strong>
                    </span>
                    <span className={quizScore !== undefined ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                      {quizScore !== undefined ? `Quiz: ${quizScore}%` : 'Chưa làm Quiz'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Checklist + Quick Tools */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800">
            <h3 className="text-base font-bold text-white mb-1">Checklist Kỷ Luật Trước Giờ Giao Dịch</h3>
            <p className="text-xs text-slate-400 mb-4">Tích đủ trước khi bấm bất kỳ nút Mua/Bán nào</p>
            <div className="space-y-2.5">
              {DAILY_CHECKLIST.map((item, idx) => {
                const checked = checkedItems.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleCheck(idx)}
                    className={`w-full flex items-start gap-2.5 p-2.5 rounded-lg text-left text-xs transition ${
                      checked
                        ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/25'
                        : 'bg-slate-900/70 text-slate-300 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <span className={checked ? 'line-through opacity-80' : ''}>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-2.5">
            <h3 className="text-sm font-bold text-white mb-2">Công Cụ Thực Hành Nhanh</h3>
            <button
              onClick={() => onNavigate('risk-tools')}
              className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-left transition"
            >
              <div className="flex items-center gap-3">
                <Calculator className="w-5 h-5 text-amber-400" />
                <div>
                  <div className="text-xs font-bold text-white">Máy Tính Position Size & Monte Carlo</div>
                  <div className="text-[11px] text-slate-400">Chứng minh toán học kỳ vọng dương 100 lệnh</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>

            <button
              onClick={() => onNavigate('knowledge')}
              className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-left transition"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-sky-400" />
                <div>
                  <div className="text-xs font-bold text-white">Bộ Máy Cào Tài Liệu & Tin Tức Internet</div>
                  <div className="text-[11px] text-slate-400">VnExpress, CafeF, Yahoo, SEC, Wikipedia, Custom URL</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
