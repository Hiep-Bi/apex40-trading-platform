import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  CandlestickChart,
  Calculator,
  Globe,
  BookOpenCheck,
  ShieldCheck,
  Wifi,
  WifiOff,
  Award,
  Database,
} from 'lucide-react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  totalXp: number;
  completedCount: number;
  totalLessons: number;
  backendOnline: boolean;
  supabaseEnabled: boolean;
  userEmail: string | null;
  onOpenAuth: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Trung Tâm Chỉ Huy', sub: 'Lộ trình & Tổng quan', icon: LayoutDashboard },
  { id: 'academy', label: 'Học Viện A–Z', sub: '6 Cấp độ + Quiz thực chiến', icon: GraduationCap },
  { id: 'simulator', label: 'Sàn Giả Lập Pro', sub: 'Paper Trading & Biểu đồ nến', icon: CandlestickChart },
  { id: 'risk-tools', label: 'Quản Trị Rủi Ro', sub: 'Position Size, Monte Carlo, DCA', icon: Calculator },
  { id: 'knowledge', label: 'Kho Dữ Liệu & Scraper', sub: 'Cào tin, Từ điển, Mô hình nến', icon: Globe },
  { id: 'journal', label: 'Nhật Ký Giao Dịch', sub: 'Thống kê R, Tâm lý & Kỷ luật', icon: BookOpenCheck },
];

function getRank(xp: number): { title: string; nextXp: number; color: string } {
  if (xp < 400) return { title: 'F0 — Tân Binh Khởi Đầu', nextXp: 400, color: 'text-slate-300' };
  if (xp < 1000) return { title: 'Học Viên Thực Chiến', nextXp: 1000, color: 'text-sky-400' };
  if (xp < 1800) return { title: 'Trader Có Kỷ Luật', nextXp: 1800, color: 'text-emerald-400' };
  if (xp < 2500) return { title: 'Chuyên Gia Quản Trị Vốn', nextXp: 2500, color: 'text-amber-400' };
  return { title: 'Master Institutional Mindset', nextXp: 3000, color: 'text-violet-400' };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  totalXp,
  completedCount,
  totalLessons,
  backendOnline,
  supabaseEnabled,
  userEmail,
  onOpenAuth,
}) => {
  const rank = getRank(totalXp);
  const pct = Math.min(100, Math.round((completedCount / Math.max(totalLessons, 1)) * 100));

  return (
    <aside className="w-72 shrink-0 bg-[#0d1321] border-r border-slate-800/80 flex flex-col h-screen sticky top-0">
      {/* Brand */}
      <div className="p-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-950/60">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg tracking-tight text-white">APEX 40</h1>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-400">Học Viện Trading 40 Năm</p>
          </div>
        </div>
      </div>

      {/* Rank card */}
      <div className="mx-4 mt-4 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-400" /> Cấp bậc hiện tại
          </span>
          <span className="font-mono text-xs font-bold text-emerald-400">{totalXp} XP</span>
        </div>
        <div className={`text-sm font-bold ${rank.color} mb-2`}>{rank.title}</div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[11px] text-slate-400">
          <span>Hoàn thành {completedCount}/{totalLessons} bài</span>
          <span className="font-mono">{pct}%</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all ${
                active
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-emerald-400' : 'text-slate-400'}`} />
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{item.label}</div>
                <div className="text-[11px] text-slate-400 truncate">{item.sub}</div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Backend & Supabase status + Disclaimer */}
      <div className="p-4 border-t border-slate-800/80 space-y-2">
        <button
          onClick={onOpenAuth}
          className="w-full flex items-center justify-between text-xs px-2.5 py-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 transition"
        >
          <span className="text-slate-300 flex items-center gap-1.5 truncate">
            <Database className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{userEmail ? userEmail : 'Supabase Cloud'}</span>
          </span>
          <span className={`font-semibold shrink-0 ml-1 ${userEmail ? 'text-emerald-400' : supabaseEnabled ? 'text-sky-400' : 'text-slate-400'}`}>
            {userEmail ? 'Synced' : supabaseEnabled ? 'Đăng nhập' : 'Setup'}
          </span>
        </button>

        <div className="flex items-center justify-between text-xs px-2.5 py-2 rounded-lg bg-slate-900/90 border border-slate-800">
          <span className="text-slate-400">Data & Scraper API</span>
          {backendOnline ? (
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <Wifi className="w-3.5 h-3.5" /> Trực tuyến
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <WifiOff className="w-3.5 h-3.5" /> Offline Mode
            </span>
          )}
        </div>
        <p className="text-[10px] leading-relaxed text-slate-500">
          Nền tảng phục vụ mục đích đào tạo & mô phỏng tài chính. Không phải tư vấn đầu tư cá nhân hay cam kết lợi nhuận.
        </p>
      </div>
    </aside>
  );
};
