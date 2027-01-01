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
  ArrowLeft,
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

const DEFAULT_SOURCES: ScraperSource[] = [
  { id: 'vnexpress_biz', name: 'VnExpress — Kinh doanh & Chứng khoán', type: 'rss', category: 'Tin Thị Trường VN', url: 'https://vnexpress.net/rss/kinh-doanh.rss', language: 'vi', description: 'Tin tức vĩ mô, chứng khoán, ngân hàng và tỷ giá Việt Nam.' },
  { id: 'cafef_home', name: 'CafeF — Tài chính & Chứng khoán', type: 'rss', category: 'Tin Thị Trường VN', url: 'https://cafef.vn/home.rss', language: 'vi', description: 'Nhịp đập thị trường chứng khoán Việt Nam và doanh nghiệp niêm yết.' },
  { id: 'cnbc_markets', name: 'CNBC — Global Markets & Wall Street', type: 'rss', category: 'Thị Trường Mỹ & Quốc Tế', url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=15839069', language: 'en', description: 'Bản tin Phố Wall, Fed, S&P 500 và doanh nghiệp Mỹ.' },
  { id: 'cointelegraph', name: 'Cointelegraph — Crypto & Digital Assets', type: 'rss', category: 'Crypto & Web3', url: 'https://cointelegraph.com/rss', language: 'en', description: 'Tin tức Bitcoin, Ethereum và phân tích thị trường Crypto.' },
  { id: 'wiki_vi', name: 'Wikipedia Tiếng Việt — Tài chính', type: 'wiki_vi', category: 'Tài Liệu Nền Tảng', url: 'https://vi.wikipedia.org/w/api.php', language: 'vi', description: 'Bách khoa toàn thư chuẩn hóa về Cổ phiếu, ETF, Phái sinh, PTKT.' },
  { id: 'wiki_en', name: 'Wikipedia English — Quant & Finance', type: 'wiki_en', category: 'Tài Liệu Nâng Cao', url: 'https://en.wikipedia.org/w/api.php', language: 'en', description: 'Tài liệu chuyên sâu: Kelly Criterion, Sharpe Ratio, MPT, Dow Theory.' },
  { id: 'sec_investor', name: 'SEC Investor.gov — Hướng dẫn chính thống', type: 'html_guides', category: 'Tài Liệu Chính Thống', url: 'https://www.investor.gov', language: 'en', description: 'Tài liệu giáo dục từ Ủy ban Chứng khoán Hoa Kỳ (SEC).' },
];

export const KnowledgeHubView: React.FC = () => {
  const [hubTab, setHubTab] = useState<HubTab>('scraper');

  // Scraper state
  const [sources, setSources] = useState<ScraperSource[]>(DEFAULT_SOURCES);
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>(DEFAULT_SOURCES.map((s) => s.id));
  const [articles, setArticles] = useState<ScrapedArticle[]>([]);
  const [activeArticle, setActiveArticle] = useState<ScrapedArticle | null>(null);
  const [mobileReading, setMobileReading] = useState(false);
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
      if (r.ok && (r.headers.get('content-type') || '').includes('application/json')) {
        const d = await r.json();
        if (d.articles?.length) {
          setArticles(d.articles);
          if (!activeArticle) setActiveArticle(d.articles[0]);
          return;
        }
      }
    } catch {}

    // Fallback to static bundled knowledge base (60+ pre-scraped real articles on GitHub Pages!)
    try {
      const r = await fetch('./data/scraped_knowledge.json');
      if (r.ok) {
        const d = await r.json();
        const savedLocal: ScrapedArticle[] = JSON.parse(localStorage.getItem('apex40_custom_articles') || '[]');
        const merged = [...savedLocal, ...(d.articles || [])];
        setArticles(merged);
        if (!activeArticle && merged.length) setActiveArticle(merged[0]);
      }
    } catch {}
  };

  useEffect(() => {
    fetch('/api/scraper/sources')
      .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('application/json') ? r.json() : null))
      .then((d) => {
        if (d?.sources?.length) {
          setSources(d.sources);
          setSelectedSourceIds(d.sources.map((s: ScraperSource) => s.id));
        }
      })
      .catch(() => {});
    fetchArticles();
  }, []);

  const runBrowserLiveScrape = async () => {
    const fetched: ScrapedArticle[] = [];
    const rep: any[] = [];
    const nowIso = new Date().toISOString();

    // 1. Live Wikipedia EN & VI directly from browser (supports CORS with origin=*)
    if (selectedSourceIds.includes('wiki_vi')) {
      try {
        const titles = encodeURIComponent('Thị trường chứng khoán|Cổ phiếu|Phân tích kỹ thuật|Quỹ hoán đổi danh mục|Hợp đồng tương lai|Lãi suất kép');
        const r = await fetch(`https://vi.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${titles}&format=json&origin=*`);
        const d = await r.json();
        const pages = Object.values(d?.query?.pages || {}) as any[];
        let cnt = 0;
        for (const p of pages) {
          if (p.title && p.extract) {
            cnt++;
            fetched.push({
              id: `browser-wikivi-${p.pageid}`,
              sourceId: 'wiki_vi',
              sourceName: 'Wikipedia Tiếng Việt (Live Browser)',
              category: 'Tài Liệu Nền Tảng',
              language: 'vi',
              title: p.title,
              url: `https://vi.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`,
              publishedAt: nowIso,
              scrapedAt: nowIso,
              summary: p.extract.slice(0, 320),
              content: p.extract,
              tags: ['Wikipedia', 'Nền tảng'],
            });
          }
        }
        rep.push({ sourceId: 'wiki_vi', status: 'ok', fetched: cnt });
      } catch {
        rep.push({ sourceId: 'wiki_vi', status: 'error', fetched: 0 });
      }
    }

    if (selectedSourceIds.includes('wiki_en')) {
      try {
        const titles = encodeURIComponent('Technical analysis|Fundamental analysis|Kelly criterion|Sharpe ratio|Modern portfolio theory|Order book');
        const r = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${titles}&format=json&origin=*`);
        const d = await r.json();
        const pages = Object.values(d?.query?.pages || {}) as any[];
        let cnt = 0;
        for (const p of pages) {
          if (p.title && p.extract) {
            cnt++;
            fetched.push({
              id: `browser-wikien-${p.pageid}`,
              sourceId: 'wiki_en',
              sourceName: 'Wikipedia English Quant (Live Browser)',
              category: 'Tài Liệu Nâng Cao',
              language: 'en',
              title: p.title,
              url: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`,
              publishedAt: nowIso,
              scrapedAt: nowIso,
              summary: p.extract.slice(0, 320),
              content: p.extract,
              tags: ['Quant', 'Wikipedia'],
            });
          }
        }
        rep.push({ sourceId: 'wiki_en', status: 'ok', fetched: cnt });
      } catch {
        rep.push({ sourceId: 'wiki_en', status: 'error', fetched: 0 });
      }
    }

    // 2. Live RSS via CORS JSON bridge (VnExpress & Cointelegraph)
    const rssTargets = [
      { id: 'vnexpress_biz', name: 'VnExpress Kinh doanh (Live)', cat: 'Tin Thị Trường VN', lang: 'vi', rss: 'https://vnexpress.net/rss/kinh-doanh.rss' },
      { id: 'cointelegraph', name: 'Cointelegraph Crypto (Live)', cat: 'Crypto & Web3', lang: 'en', rss: 'https://cointelegraph.com/rss' },
    ].filter((t) => selectedSourceIds.includes(t.id));

    for (const t of rssTargets) {
      try {
        const r = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(t.rss)}`);
        const d = await r.json();
        const items = (d?.items || []).slice(0, 6);
        for (const it of items) {
          const clean = (it.description || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
          fetched.push({
            id: `browser-${t.id}-${encodeURIComponent(it.link || it.title).slice(0, 24)}`,
            sourceId: t.id,
            sourceName: t.name,
            category: t.cat,
            language: t.lang,
            title: it.title,
            url: it.link || t.rss,
            publishedAt: it.pubDate || nowIso,
            scrapedAt: nowIso,
            summary: clean.slice(0, 320) || it.title,
            content: clean || it.title,
            tags: [t.cat],
          });
        }
        rep.push({ sourceId: t.id, status: 'ok', fetched: items.length });
      } catch {
        rep.push({ sourceId: t.id, status: 'error', fetched: 0 });
      }
    }

    setScrapeReport(rep);
    if (fetched.length > 0) {
      setArticles((prev) => {
        const map = new Map<string, ScrapedArticle>();
        for (const a of [...fetched, ...prev]) map.set(a.id, a);
        return Array.from(map.values());
      });
      setScrapeStatus(`Web Live Scraper đã cập nhật thêm ${fetched.length} tài liệu/tin mới trực tiếp trên trình duyệt!`);
    } else {
      setScrapeStatus('Đã nạp sẵn 60 tài liệu mới nhất được hệ thống GitHub Actions tự động cào hàng ngày!');
    }
  };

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
      if (r.ok && (r.headers.get('content-type') || '').includes('application/json')) {
        const d = await r.json();
        setScrapeReport(d.report || []);
        setScrapeStatus(
          `Backend đã cào thành công ${d.fetchedThisRun} tài liệu/bản tin (thêm mới ${d.newlyAdded}). Tổng kho hiện có ${d.totalArticles} tài liệu!`
        );
        await fetchArticles();
        return;
      }
      // Static public web mode -> run browser-native live scraper!
      await runBrowserLiveScrape();
    } catch {
      await runBrowserLiveScrape();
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
      if (r.ok && (r.headers.get('content-type') || '').includes('application/json')) {
        const d = await r.json();
        setCustomUrl('');
        setScrapeStatus(`Đã cào & lưu tài liệu: "${d.article.title}"`);
        await fetchArticles();
        setActiveArticle(d.article);
        setMobileReading(true);
        return;
      }
      // Static web fallback: extract via Jina Reader public markdown endpoint (CORS enabled!)
      const jinaRes = await fetch(`https://r.jina.ai/${customUrl.trim()}`);
      if (!jinaRes.ok) throw new Error('Không trích xuất được URL này từ trình duyệt.');
      const text = await jinaRes.text();
      const firstLine = text.split('\n').find((l) => l.trim().length > 5) || customUrl.trim();
      const art: ScrapedArticle = {
        id: `custom-${Date.now()}`,
        sourceId: 'custom_url',
        sourceName: 'URL Tự Cào (Web Reader)',
        category: 'Tài Liệu Tự Cào',
        language: 'auto',
        title: firstLine.replace(/^Title:\s*/i, '').slice(0, 160),
        url: customUrl.trim(),
        publishedAt: new Date().toISOString(),
        scrapedAt: new Date().toISOString(),
        summary: text.slice(0, 320),
        content: text.slice(0, 8000),
        tags: ['Tự cào'],
      };
      const prevCustom = JSON.parse(localStorage.getItem('apex40_custom_articles') || '[]');
      localStorage.setItem('apex40_custom_articles', JSON.stringify([art, ...prevCustom].slice(0, 30)));
      setArticles((prev) => [art, ...prev]);
      setActiveArticle(art);
      setMobileReading(true);
      setCustomUrl('');
      setScrapeStatus(`Đã trích xuất & lưu tài liệu từ URL: "${art.title}"`);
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

          {/* Articles Explorer + Reader (Responsive Master-Detail on Mobile!) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className={`xl:col-span-5 space-y-3 ${mobileReading ? 'hidden xl:block' : 'block'}`}>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Tìm trong toàn bộ kho tài liệu đã cào..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0d1321] border border-slate-800 text-xs text-white outline-none focus:border-emerald-500"
                  />
                </div>
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#0d1321] border border-slate-800 text-xs text-slate-200"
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
                      onClick={() => {
                        setActiveArticle(art);
                        setMobileReading(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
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
            <div className={`xl:col-span-7 rounded-2xl bg-[#0d1321] border border-slate-800 p-4 sm:p-6 ${mobileReading ? 'block' : 'hidden xl:block'}`}>
              {mobileReading && (
                <button
                  onClick={() => setMobileReading(false)}
                  className="xl:hidden mb-4 px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-emerald-300 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Quay lại danh sách tài liệu
                </button>
              )}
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
