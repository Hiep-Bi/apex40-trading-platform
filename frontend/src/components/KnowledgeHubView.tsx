import React, { useEffect, useMemo, useState } from 'react';
import {
  Globe,
  BookA,
  Shapes,
  Search,
  RefreshCw,
  Link2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { GLOSSARY_ITEMS } from '../data/glossary';
import { PATTERN_ITEMS } from '../data/patterns';
import { ScrapedArticle, ScraperSource } from '../types';

type HubTab = 'scraper' | 'glossary' | 'patterns';

const PatternSVG: React.FC<{ type: string }> = ({ type }) => {
  return (
    <svg viewBox="0 0 220 110" className="w-full h-28 bg-slate-950 rounded-xl border border-slate-800">
      <line x1="10" y1="90" x2="210" y2="90" stroke="#1e293b" strokeDasharray="3 3" />
      <line x1="10" y1="25" x2="210" y2="25" stroke="#1e293b" strokeDasharray="3 3" />

      {type === 'hammer' && (
        <>
          <rect x="45" y="25" width="14" height="30" fill="#f43f5e" rx="1" />
          <line x1="52" y1="18" x2="52" y2="62" stroke="#f43f5e" strokeWidth="2" />
          <rect x="75" y="45" width="14" height="28" fill="#f43f5e" rx="1" />
          <line x1="82" y1="40" x2="82" y2="80" stroke="#f43f5e" strokeWidth="2" />
          {/* Hammer */}
          <line x1="112" y1="54" x2="112" y2="96" stroke="#10b981" strokeWidth="2.5" />
          <rect x="104" y="55" width="16" height="12" fill="#10b981" rx="1" />
          {/* Confirm */}
          <line x1="142" y1="28" x2="142" y2="62" stroke="#10b981" strokeWidth="2" />
          <rect x="135" y="32" width="14" height="26" fill="#10b981" rx="1" />
          <text x="112" y="106" textAnchor="middle" fill="#10b981" fontSize="9">Rút chân hỗ trợ</text>
        </>
      )}

      {type === 'bullish-engulfing' && (
        <>
          <rect x="60" y="40" width="14" height="28" fill="#f43f5e" rx="1" />
          <rect x="92" y="54" width="14" height="22" fill="#f43f5e" rx="1" />
          <line x1="99" y1="48" x2="99" y2="82" stroke="#f43f5e" strokeWidth="2" />
          <line x1="126" y1="30" x2="126" y2="88" stroke="#10b981" strokeWidth="2" />
          <rect x="117" y="36" width="18" height="46" fill="#10b981" rx="1" />
          <rect x="150" y="22" width="14" height="22" fill="#10b981" rx="1" />
        </>
      )}

      {type === 'morning-star' && (
        <>
          <rect x="55" y="24" width="16" height="46" fill="#f43f5e" rx="1" />
          <line x1="106" y1="68" x2="106" y2="94" stroke="#f59e0b" strokeWidth="2" />
          <rect x="99" y="76" width="14" height="8" fill="#f59e0b" rx="1" />
          <rect x="140" y="28" width="16" height="44" fill="#10b981" rx="1" />
        </>
      )}

      {type === 'shooting-star' && (
        <>
          <rect x="52" y="60" width="14" height="26" fill="#10b981" rx="1" />
          <rect x="82" y="40" width="14" height="28" fill="#10b981" rx="1" />
          <line x1="115" y1="12" x2="115" y2="54" stroke="#f43f5e" strokeWidth="2.5" />
          <rect x="107" y="42" width="16" height="11" fill="#f43f5e" rx="1" />
          <rect x="140" y="52" width="14" height="32" fill="#f43f5e" rx="1" />
        </>
      )}

      {type === 'bearish-engulfing' && (
        <>
          <rect x="65" y="52" width="14" height="26" fill="#10b981" rx="1" />
          <rect x="95" y="34" width="14" height="22" fill="#10b981" rx="1" />
          <line x1="128" y1="22" x2="128" y2="82" stroke="#f43f5e" strokeWidth="2" />
          <rect x="119" y="28" width="18" height="46" fill="#f43f5e" rx="1" />
          <rect x="150" y="68" width="14" height="22" fill="#f43f5e" rx="1" />
        </>
      )}

      {type === 'double-bottom' && (
        <>
          <line x1="30" y1="48" x2="195" y2="48" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.5" />
          <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="20,30 58,86 100,48 138,84 166,48 196,18" />
          <circle cx="166" cy="48" r="4" fill="#f59e0b" />
          <text x="166" y="40" textAnchor="middle" fill="#f59e0b" fontSize="9">Breakout</text>
        </>
      )}

      {type === 'head-shoulders' && (
        <>
          <line x1="25" y1="74" x2="198" y2="74" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.5" />
          <polyline fill="none" stroke="#f43f5e" strokeWidth="2.5" points="20,92 52,44 78,74 108,18 138,74 162,48 182,74 202,98" />
          <circle cx="182" cy="74" r="4" fill="#f59e0b" />
        </>
      )}

      {type === 'cup-handle' && (
        <>
          <line x1="28" y1="36" x2="198" y2="36" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.5" />
          <path d="M 22 36 Q 82 105 142 36 L 158 50 L 174 36 L 198 15" fill="none" stroke="#10b981" strokeWidth="2.5" />
          <circle cx="174" cy="36" r="4" fill="#f59e0b" />
          <text x="174" y="28" textAnchor="middle" fill="#f59e0b" fontSize="9">Pivot</text>
        </>
      )}

      {type === 'bull-flag' && (
        <>
          <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="28,94 74,28 96,46 114,34 134,50 152,38 192,14" />
          <line x1="74" y1="28" x2="156" y2="40" stroke="#38bdf8" strokeDasharray="3 3" />
          <line x1="94" y1="48" x2="150" y2="54" stroke="#38bdf8" strokeDasharray="3 3" />
        </>
      )}

      {type === 'wyckoff-spring' && (
        <>
          <rect x="30" y="34" width="130" height="44" fill="rgba(56,189,248,0.07)" stroke="#38bdf8" strokeDasharray="4 3" />
          <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="20,42 52,76 80,38 106,76 126,95 144,68 164,34 198,14" />
          <circle cx="126" cy="95" r="4" fill="#f59e0b" />
          <text x="126" y="106" textAnchor="middle" fill="#f59e0b" fontSize="9">Spring (Quét SL)</text>
        </>
      )}
    </svg>
  );
};

export const KnowledgeHubView: React.FC = () => {
  const [hubTab, setHubTab] = useState<HubTab>('scraper');

  // Scraper state
  const [sources, setSources] = useState<ScraperSource[]>([]);
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [articles, setArticles] = useState<ScrapedArticle[]>([]);
  const [activeArticle, setActiveArticle] = useState<ScrapedArticle | null>(null);
  const [scraping, setScraping] = useState(false);
  const [scrapeStatus, setScrapeStatus] = useState<string | null>(null);
  const [scrapeReport, setScrapeReport] = useState<any[] | null>(null);
  const [searchQ, setSearchQ] = useState('');
  const [catFilter, setCatFilter] = useState('Tất cả');
  const [customUrl, setCustomUrl] = useState('');
  const [fetchingUrl, setFetchingUrl] = useState(false);

  // Glossary state
  const [gSearch, setGSearch] = useState('');
  const [gCat, setGCat] = useState('Tất cả');

  // Pattern state
  const [pCat, setPCat] = useState('Tất cả');

  const fetchArticles = async () => {
    try {
      const r = await fetch('/api/scraper/articles');
      if (r.ok) {
        const d = await r.json();
        setArticles(d.articles || []);
        if (!activeArticle && d.articles?.length) setActiveArticle(d.articles[0]);
      }
    } catch {
      // ignore if backend offline
    }
  };

  useEffect(() => {
    fetch('/api/scraper/sources')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.sources) {
          setSources(d.sources);
          setSelectedSourceIds(d.sources.map((s: ScraperSource) => s.id));
        }
      })
      .catch(() => {});
    fetchArticles();
  }, []);

  const handleRunScraper = async () => {
    setScraping(true);
    setScrapeStatus(null);
    setScrapeReport(null);
    try {
      const r = await fetch('/api/scraper/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source_ids: selectedSourceIds }),
      });
      if (!r.ok) throw new Error('Không thể kết nối Backend Scraper API (đảm bảo FastAPI đang chạy cổng 8000).');
      const d = await r.json();
      setScrapeReport(d.report || []);
      setScrapeStatus(
        `Đã cào thành công ${d.fetchedThisRun} tài liệu/bản tin (thêm mới ${d.newlyAdded}). Tổng kho hiện có ${d.totalArticles} tài liệu!`
      );
      await fetchArticles();
    } catch (err: any) {
      setScrapeStatus(`Lỗi: ${err.message}`);
    } finally {
      setScraping(false);
    }
  };

  const handleFetchCustomUrl = async () => {
    if (!customUrl.trim()) return;
    setFetchingUrl(true);
    setScrapeStatus(null);
    try {
      const r = await fetch('/api/scraper/fetch-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: customUrl.trim(), category: 'Tài Liệu Tự Cào' }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.detail || 'Không cào được URL này.');
      setCustomUrl('');
      setScrapeStatus(`Đã cào & lưu tài liệu: "${d.article.title}"`);
      await fetchArticles();
      setActiveArticle(d.article);
    } catch (err: any) {
      setScrapeStatus(`Lỗi cào URL: ${err.message}`);
    } finally {
      setFetchingUrl(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    try {
      const r = await fetch(`/api/scraper/articles/${id}`, { method: 'DELETE' });
      if (r.ok) {
        setArticles((prev) => prev.filter((a) => a.id !== id));
        if (activeArticle?.id === id) setActiveArticle(null);
      }
    } catch {}
  };

  const categories = useMemo(
    () => ['Tất cả', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      if (catFilter !== 'Tất cả' && a.category !== catFilter) return false;
      if (searchQ.trim()) {
        const q = searchQ.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [articles, catFilter, searchQ]);

  const gCategories = ['Tất cả', ...Array.from(new Set(GLOSSARY_ITEMS.map((g) => g.category)))];
  const filteredGlossary = useMemo(() => {
    return GLOSSARY_ITEMS.filter((g) => {
      if (gCat !== 'Tất cả' && g.category !== gCat) return false;
      if (gSearch.trim()) {
        const q = gSearch.toLowerCase();
        return (
          g.term.toLowerCase().includes(q) ||
          g.viName.toLowerCase().includes(q) ||
          g.definition.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [gSearch, gCat]);

  const pCategories = ['Tất cả', ...Array.from(new Set(PATTERN_ITEMS.map((p) => p.category)))];
  const filteredPatterns = useMemo(
    () => (pCat === 'Tất cả' ? PATTERN_ITEMS : PATTERN_ITEMS.filter((p) => p.category === pCat)),
    [pCat]
  );

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-[#0d1321] border border-slate-800">
        {[
          { id: 'scraper', label: `1. Bộ Máy Cào Dữ Liệu Internet (${articles.length} tài liệu)`, icon: Globe },
          { id: 'glossary', label: `2. Từ Điển Trading A–Z (${GLOSSARY_ITEMS.length} thuật ngữ)`, icon: BookA },
          { id: 'patterns', label: `3. Bách Khoa Mô Hình Nến & Biểu Đồ (${PATTERN_ITEMS.length} mẫu)`, icon: Shapes },
        ].map((item) => {
          const Icon = item.icon;
          const active = hubTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setHubTab(item.id as HubTab)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                active ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: LIVE SCRAPER */}
      {hubTab === 'scraper' && (
        <div className="space-y-5">
          {/* Scraper Control Panel */}
          <div className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  Trình Cào & Tổng Hợp Tài Liệu Internet Tự Động
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Tự động thu thập tin vĩ mô, tài liệu chứng khoán chuẩn hóa từ VnExpress, CafeF, CNBC, Cointelegraph, SEC Investor.gov, Wikipedia và bất kỳ URL nào bạn dán vào.
                </p>
              </div>
              <button
                onClick={handleRunScraper}
                disabled={scraping}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-extrabold text-xs flex items-center gap-2 transition"
              >
                <RefreshCw className={`w-4 h-4 ${scraping ? 'animate-spin' : ''}`} />
                {scraping ? 'Đang cào dữ liệu từ Internet...' : 'Cào Dữ Liệu Internet Ngay'}
              </button>
            </div>

            {/* Source checkboxes */}
            {sources.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {sources.map((src) => {
                  const checked = selectedSourceIds.includes(src.id);
                  return (
                    <button
                      key={src.id}
                      onClick={() =>
                        setSelectedSourceIds((prev) =>
                          prev.includes(src.id) ? prev.filter((x) => x !== src.id) : [...prev, src.id]
                        )
                      }
                      className={`p-2.5 rounded-xl text-left border text-xs transition ${
                        checked
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-100'
                          : 'bg-slate-900/70 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-bold flex items-center justify-between">
                        <span className="truncate">{src.name}</span>
                        <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                          {src.language}
                        </span>
                      </div>
                      <div className="text-[11px] opacity-75 line-clamp-1 mt-0.5">{src.description}</div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Custom URL Scraper */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
              <div className="flex-1 min-w-[260px] relative">
                <Link2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="Dán bất kỳ URL bài học / tài liệu chứng khoán nào (VD: https://en.wikipedia.org/wiki/Candlestick_chart)..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:border-sky-500 outline-none"
                />
              </div>
              <button
                onClick={handleFetchCustomUrl}
                disabled={fetchingUrl || !customUrl.trim()}
                className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-bold text-xs"
              >
                {fetchingUrl ? 'Đang trích xuất...' : 'Cào & Lưu URL Này'}
              </button>
            </div>

            {scrapeStatus && (
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{scrapeStatus}</span>
              </div>
            )}

            {scrapeReport && (
              <div className="flex flex-wrap gap-2 text-[11px]">
                {scrapeReport.map((r) => (
                  <span
                    key={r.sourceId}
                    className={`px-2.5 py-1 rounded-lg border ${
                      r.status === 'ok'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}
                  >
                    {r.sourceId}: {r.status === 'ok' ? `+${r.fetched} bài` : 'Lỗi kết nối'}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Articles Explorer + Reader */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-5 space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Tìm trong toàn bộ kho tài liệu đã cào..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d1321] border border-slate-800 text-xs text-white outline-none focus:border-emerald-500"
                  />
                </div>
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#0d1321] border border-slate-800 text-xs text-slate-200"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
                {filteredArticles.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#0d1321] border border-slate-800 text-center text-xs text-slate-400">
                    Chưa có bài viết khớp bộ lọc. Hãy bấm nút "Cào Dữ Liệu Internet Ngay" ở trên!
                  </div>
                ) : (
                  filteredArticles.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => setActiveArticle(art)}
                      className={`w-full text-left p-3.5 rounded-xl border transition ${
                        activeArticle?.id === art.id
                          ? 'bg-emerald-500/10 border-emerald-500/40'
                          : 'bg-[#0d1321] border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400 mb-1">
                        <span className="font-bold text-sky-400 truncate">{art.sourceName}</span>
                        <span className="shrink-0 px-1.5 py-0.5 rounded bg-slate-800">{art.category}</span>
                      </div>
                      <div className="text-xs font-bold text-white line-clamp-2">{art.title}</div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{art.summary}</p>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Article Reader */}
            <div className="xl:col-span-7 rounded-2xl bg-[#0d1321] border border-slate-800 p-6">
              {activeArticle ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold">
                          {activeArticle.category}
                        </span>
                        <span className="text-slate-400">{activeArticle.sourceName}</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-white leading-snug">{activeArticle.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={activeArticle.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400"
                        title="Mở nguồn gốc"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleDeleteArticle(activeArticle.id)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                        title="Xóa tài liệu này"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeArticle.tags.map((t) => (
                      <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line max-h-[420px] overflow-y-auto pr-2">
                    {activeArticle.content}
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs py-16">
                  <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                  Chọn một tài liệu bên trái để đọc nội dung chi tiết.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GLOSSARY */}
      {hubTab === 'glossary' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3 items-center justify-between p-4 rounded-2xl bg-[#0d1321] border border-slate-800">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={gSearch}
                onChange={(e) => setGSearch(e.target.value)}
                placeholder="Tra cứu nhanh thuật ngữ (VD: ATO, P/E, Margin, RSI, Kelly, Short, T+2.5)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {gCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setGCat(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    gCat === c ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((item) => (
              <div key={item.term} className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-white">{item.term}</h3>
                    <div className="text-xs text-emerald-400 font-medium">{item.viName}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs lg:text-sm text-slate-300 leading-relaxed">{item.definition}</p>
                <div className="p-2.5 rounded-lg bg-slate-900/90 text-xs text-slate-300">
                  <strong className="text-sky-400">Ví dụ: </strong>
                  {item.example}
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Mẹo Mentor: </strong>
                    {item.mentorTip}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PATTERN ENCYCLOPEDIA */}
      {hubTab === 'patterns' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 p-4 rounded-2xl bg-[#0d1321] border border-slate-800">
            {pCategories.map((c) => (
              <button
                key={c}
                onClick={() => setPCat(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  pCat === c ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredPatterns.map((p) => (
              <div key={p.id} className="p-5 rounded-2xl bg-[#0d1321] border border-slate-800 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-white">{p.name}</h3>
                    <div className="text-xs text-slate-400">{p.viName}</div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      p.bias === 'BULLISH'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {p.bias === 'BULLISH' ? 'TÍN HIỆU TĂNG' : 'TÍN HIỆU GIẢM'}
                  </span>
                </div>

                <PatternSVG type={p.svgType} />

                <p className="text-xs text-slate-300 leading-relaxed">{p.description}</p>

                <div className="space-y-1.5 text-xs">
                  <div className="p-2 rounded-lg bg-slate-900/90 text-slate-200">
                    <strong className="text-emerald-400">Điểm vào (Entry): </strong>
                    {p.entryRule}
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900/90 text-slate-200">
                    <strong className="text-rose-400">Cắt lỗ (Stop-Loss): </strong>
                    {p.stopLossRule}
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900/90 text-slate-200">
                    <strong className="text-sky-400">Chốt lời (Target): </strong>
                    {p.takeProfitRule}
                  </div>
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-200">
                    <strong>⚠️ Cảnh báo Bẫy (Fakeout): </strong>
                    {p.trapWarning}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
