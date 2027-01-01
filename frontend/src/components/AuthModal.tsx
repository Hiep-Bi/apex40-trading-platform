import React, { useState } from 'react';
import { Database, X, LogIn, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { isSupabaseEnabled, supabase } from '../lib/supabase';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  userEmail: string | null;
  onSignOut: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose, userEmail, onSignOut }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setMessage(null);
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage({
          type: 'ok',
          text: 'Đăng ký thành công! Kiểm tra email xác nhận (hoặc đăng nhập ngay nếu đã tắt confirm email trong Supabase).',
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage({ type: 'ok', text: 'Đăng nhập thành công! Đang đồng bộ dữ liệu từ Supabase Cloud...' });
        setTimeout(() => onClose(), 800);
      }
    } catch (err: any) {
      setMessage({ type: 'err', text: err.message || 'Lỗi xác thực Supabase.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-[#0d1321] border border-slate-700 p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-extrabold text-white">Supabase Cloud Sync</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSupabaseEnabled ? (
          <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
              Ứng dụng hiện đang chạy ở chế độ <strong>Local Storage</strong> (lưu trực tiếp trên trình duyệt).
            </div>
            <p>Để bật đồng bộ đa thiết bị với <strong>Supabase Postgres</strong>:</p>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
              <li>Tạo Project miễn phí tại <strong>supabase.com</strong>.</li>
              <li>Chạy file SQL <code className="text-emerald-300">supabase/migrations/20260101000000_init_apex40.sql</code> trong Supabase SQL Editor.</li>
              <li>Tạo file <code className="text-emerald-300">frontend/.env</code> với <code className="text-sky-300">VITE_SUPABASE_URL</code> và <code className="text-sky-300">VITE_SUPABASE_PUBLISHABLE_KEY</code>.</li>
              <li>Khởi động lại <code className="text-emerald-300">npm run dev</code>.</li>
            </ol>
          </div>
        ) : userEmail ? (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Đã kết nối Cloud với tài khoản <strong>{userEmail}</strong>. Tiến độ học, Quiz, Paper Trading & Nhật ký đang tự động đồng bộ!</span>
            </div>
            <button
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-bold"
            >
              Đăng xuất khỏi Supabase Cloud
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                  mode === 'login'
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" /> Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                  mode === 'signup'
                    ? 'bg-sky-500/20 border-sky-500/40 text-sky-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" /> Tạo tài khoản
              </button>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@email.com"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Mật khẩu (≥ 6 ký tự)</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            {message && (
              <div
                className={`p-2.5 rounded-xl text-xs flex items-start gap-2 border ${
                  message.type === 'ok'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                }`}
              >
                {message.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{message.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-extrabold text-xs"
            >
              {loading ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập & Đồng bộ Cloud' : 'Đăng ký Tài khoản Cloud'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
