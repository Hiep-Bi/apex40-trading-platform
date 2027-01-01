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
  Award,
  Database,
  Menu,
  X,
  Sparkles,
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
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: (open: boolean) => void;
}

export const NAV_ITEMS: {
  id: NavTab;
  label: string;
  shortLabel: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Trung Tâm Chỉ Huy', shortLabel: 'Tổng quan', sub: 'Lộ trình & Tổng quan', icon: LayoutDashboard },
  { id: 'academy', label: 'Học Viện A–Z', shortLabel: 'Học viện', sub: '6 Cấp độ + Quiz thực chiến', icon: GraduationCap },
  { id: 'simulator', label: 'Sàn Giả Lập Pro', shortLabel: 'Sàn Pro', sub: 'Paper Trading & Biểu đồ nến', icon: CandlestickChart },
  { id: 'risk-tools', label: 'Quản Trị Rủi Ro', shortLabel: 'Rủi ro', sub: 'Position Size, Monte Carlo, DCA', icon: Calculator },
  { id: 'knowledge', label: 'Kho Dữ Liệu & Scraper', shortLabel: 'Kho tin', sub: 'Cào tin, Từ điển, Mô hình nến', icon: Globe },
  { id: 'journal', label: 'Nhật Ký Giao Dịch', shortLabel: 'Nhật ký', sub: 'Thống kê R, Tâm lý & Kỷ luật', icon: BookOpenCheck },
];

export function getRank(xp: number): { title: string; nextXp: number; color: string } {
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
  mobileDrawerOpen,
  setMobileDrawerOpen,
}) => {
  const rank = getRank(totalXp);
  const pct = Math.min(100, Math.round((completedCount / Math.max(totalLessons, 1)) * 100));

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-950/70">
            <ShieldCheck className="w-6 h-6 text-slate-950" />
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
        {isMobile && (
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white"
            aria-label="Đóng menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Rank card */}
      <div className="mx-4 mt-4 p-3.5 rounded-xl bg-slate-900/85 border border-slate-800/90">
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
              onClick={() => {
                onSelectTab(item.id);
                if (isMobile) setMobileDrawerOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all ${
                active
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 shadow-sm shadow-emerald-950/50'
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
          onClick={() => {
            onOpenAuth();
            if (isMobile) setMobileDrawerOpen(false);
          }}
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
          <span className="text-slate-400">Nguồn Dữ Liệu</span>
          {backendOnline ? (
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <Wifi className="w-3.5 h-3.5" /> Local API + Live
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-sky-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" /> Web Live Mode
            </span>
          )}
        </div>
        <p className="text-[10px] leading-relaxed text-slate-500">
          Nền tảng phục vụ mục đích đào tạo & mô phỏng tài chính. Không phải tư vấn đầu tư cá nhân hay cam kết lợi nhuận.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 bg-[#0b1120]/95 backdrop-blur-xl border-r border-slate-800/80 flex-col h-screen sticky top-0">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 h-14 bg-[#0b1120]/90 backdrop-blur-xl border-b border-slate-800/80 px-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="p-2 -ml-1 rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-white"
            aria-label="Mở menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-slate-950" />
            </div>
            <span className="font-extrabold text-base tracking-tight text-white">APEX 40</span>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              PRO
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono font-bold text-emerald-400">
            {totalXp} XP
          </span>
          <button
            onClick={onOpenAuth}
            className={`p-2 rounded-xl border text-xs transition ${
              userEmail
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}
            aria-label="Supabase Cloud Sync"
          >
            <Database className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#0b1120] border-r border-slate-800 h-full shadow-2xl z-10">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0b1120]/95 backdrop-blur-xl border-t border-slate-800/90 safe-pb">
        <div className="grid grid-cols-6 px-1 pt-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-xl transition ${
                  active ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div
                  className={`p-1.5 rounded-xl transition ${
                    active ? 'bg-emerald-500/15' : ''
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-semibold mt-0.5 truncate max-w-full px-0.5">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
