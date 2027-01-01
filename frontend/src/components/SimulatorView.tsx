import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  createChart,
  IChartApi,
  ISeriesApi,
  UTCTimestamp,
  ColorType,
  CrosshairMode,
} from 'lightweight-charts';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Info,
  CheckCircle2,
  XCircle,
  BookOpenCheck,
} from 'lucide-react';
import {
  Candle,
  ClosedTrade,
  MarketSymbol,
  OrderSide,
  OrderType,
  PaperPosition,
  PendingOrder,
} from '../types';

const FALLBACK_SYMBOLS: MarketSymbol[] = [
  { symbol: 'FPT.VN', display: 'FPT', name: 'CTCP FPT (HOSE)', market: 'VN_STOCK', exchange: 'HOSE', currency: 'VND', lotSize: 100, priceBandPct: 7, settlement: 'T+2.5', basePrice: 132000, volatility: 0.018 },
  { symbol: 'VCB.VN', display: 'VCB', name: 'Vietcombank (HOSE)', market: 'VN_STOCK', exchange: 'HOSE', currency: 'VND', lotSize: 100, priceBandPct: 7, settlement: 'T+2.5', basePrice: 91500, volatility: 0.014 },
  { symbol: 'HPG.VN', display: 'HPG', name: 'Tập đoàn Hòa Phát (HOSE)', market: 'VN_STOCK', exchange: 'HOSE', currency: 'VND', lotSize: 100, priceBandPct: 7, settlement: 'T+2.5', basePrice: 27800, volatility: 0.022 },
  { symbol: 'VN30F1M', display: 'VN30F1M', name: 'HĐTL VN30 (Phái sinh)', market: 'VN_DERIVATIVE', exchange: 'HNX', currency: 'PTS', lotSize: 1, priceBandPct: 7, settlement: 'T+0', basePrice: 1345, volatility: 0.015 },
  { symbol: 'AAPL', display: 'AAPL', name: 'Apple Inc. (NASDAQ)', market: 'US_STOCK', exchange: 'NASDAQ', currency: 'USD', lotSize: 1, priceBandPct: null, settlement: 'T+1', basePrice: 228.5, volatility: 0.017 },
  { symbol: 'NVDA', display: 'NVDA', name: 'NVIDIA Corp. (NASDAQ)', market: 'US_STOCK', exchange: 'NASDAQ', currency: 'USD', lotSize: 1, priceBandPct: null, settlement: 'T+1', basePrice: 138.0, volatility: 0.032 },
  { symbol: 'SPY', display: 'SPY', name: 'S&P 500 ETF Trust', market: 'US_STOCK', exchange: 'NYSE', currency: 'USD', lotSize: 1, priceBandPct: null, settlement: 'T+1', basePrice: 585.0, volatility: 0.011 },
  { symbol: 'BTCUSDT', display: 'BTC/USDT', name: 'Bitcoin / Tether (24/7)', market: 'CRYPTO', exchange: 'Binance', currency: 'USDT', lotSize: 0.001, priceBandPct: null, settlement: 'T+0', basePrice: 94500, volatility: 0.034 },
  { symbol: 'ETHUSDT', display: 'ETH/USDT', name: 'Ethereum / Tether (24/7)', market: 'CRYPTO', exchange: 'Binance', currency: 'USDT', lotSize: 0.01, priceBandPct: null, settlement: 'T+0', basePrice: 3350, volatility: 0.038 },
  { symbol: 'GC=F', display: 'XAU/USD', name: 'Vàng Thế Giới (Gold)', market: 'COMMODITY', exchange: 'COMEX', currency: 'USD', lotSize: 1, priceBandPct: null, settlement: 'T+0', basePrice: 2680, volatility: 0.012 },
];

const ORDER_HELP: Record<OrderType, string> = {
  MP: 'Lệnh Thị Trường: Khớp ngay lập tức tại giá hiện tại (chịu nhẹ trượt giá 0.05%). Dùng khi cần vào/thoát nhanh.',
  LO: 'Lệnh Giới Hạn: Chờ khớp khi giá thị trường chạm đúng mức Giá Giới Hạn bạn đặt hoặc tốt hơn.',
  ATO: 'Định kỳ Mở cửa (HOSE 9:00–9:15): Khớp tại giá mở cửa cây nến tiếp theo, ưu tiên trước LO.',
  ATC: 'Định kỳ Đóng cửa (HOSE/HNX 14:30–14:45): Khớp tại giá đóng cửa phiên, thường dùng chốt vị thế cuối ngày.',
  MTL: 'Market-To-Limit (HNX/KRX): Khớp ngay phần có sẵn tại giá thị trường, phần dư tự chuyển thành LO.',
  MAK: 'Match-And-Kill: Khớp ngay phần khối lượng có sẵn, hủy phần dư chưa khớp.',
  MOK: 'Match-Or-Kill: Yêu cầu khớp 100% khối lượng ngay lập tức hoặc hủy toàn bộ.',
  STOP_LIMIT: 'Stop-Limit: Kích hoạt lệnh chờ mua/bán Breakout khi giá vượt qua ngưỡng kích hoạt.',
};

function generateLocalFallback(sym: MarketSymbol, count = 200): Candle[] {
  const out: Candle[] = [];
  let price = sym.basePrice * 0.85;
  const nowSec = Math.floor(Date.now() / 1000) - count * 86400;
  let drift = 0.0007;
  for (let i = 0; i < count; i++) {
    if (i % 35 === 0) drift = (Math.sin(i * 1.7 + sym.basePrice) * 0.4 + 0.05) * sym.volatility;
    const r = Math.sin(i * 12.989 + sym.basePrice * 0.13) * 43758.5453;
    const u1 = r - Math.floor(r);
    const r2 = Math.cos(i * 78.233 + sym.basePrice * 0.07) * 19341.213;
    const u2 = r2 - Math.floor(r2);
    const shock = (u1 + u2 - 1) * sym.volatility * 1.4 + drift;
    const o = price;
    const c = Math.max(o * (1 + shock), sym.basePrice * 0.25);
    const h = Math.max(o, c) * (1 + Math.abs(u1 - 0.5) * sym.volatility * 1.2);
    const l = Math.min(o, c) * (1 - Math.abs(u2 - 0.5) * sym.volatility * 1.2);
    const round = (v: number) => (sym.currency === 'VND' ? Math.round(v / 50) * 50 : Number(v.toFixed(2)));
    out.push({
      time: nowSec + i * 86400,
      open: round(o),
      high: round(Math.max(h, o, c)),
      low: round(Math.min(l, o, c)),
      close: round(c),
      volume: Math.round((900000 + u1 * 2100000) * (1 + Math.abs(shock) * 18)),
    });
    price = c;
  }
  return out;
}

function calcEMA(candles: Candle[], period: number): { time: UTCTimestamp; value: number }[] {
  if (candles.length < period) return [];
  const k = 2 / (period + 1);
  let ema = candles.slice(0, period).reduce((s, c) => s + c.close, 0) / period;
  const res: { time: UTCTimestamp; value: number }[] = [];
  for (let i = period; i < candles.length; i++) {
    ema = candles[i].close * k + ema * (1 - k);
    res.push({ time: candles[i].time as UTCTimestamp, value: Number(ema.toFixed(2)) });
  }
  return res;
}

function calcSMA(candles: Candle[], period: number): { time: UTCTimestamp; value: number }[] {
  const res: { time: UTCTimestamp; value: number }[] = [];
  for (let i = period - 1; i < candles.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) sum += candles[j].close;
    res.push({ time: candles[i].time as UTCTimestamp, value: Number((sum / period).toFixed(2)) });
  }
  return res;
}

function calcBollinger(candles: Candle[], period = 20, mult = 2) {
  const upper: { time: UTCTimestamp; value: number }[] = [];
  const lower: { time: UTCTimestamp; value: number }[] = [];
  for (let i = period - 1; i < candles.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) sum += candles[j].close;
    const mean = sum / period;
    let sq = 0;
    for (let j = i - period + 1; j <= i; j++) sq += (candles[j].close - mean) ** 2;
    const sd = Math.sqrt(sq / period);
    upper.push({ time: candles[i].time as UTCTimestamp, value: Number((mean + mult * sd).toFixed(2)) });
    lower.push({ time: candles[i].time as UTCTimestamp, value: Number((mean - mult * sd).toFixed(2)) });
  }
  return { upper, lower };
}

function calcRSI(candles: Candle[], period = 14): number {
  if (candles.length < period + 1) return 50;
  let gains = 0;
  let losses = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    if (diff > 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  const rs = gains / losses;
  return Number((100 - 100 / (1 + rs)).toFixed(1));
}

function calcATR(candles: Candle[], period = 14): number {
  if (candles.length < period + 1) return 0;
  let sum = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const c = candles[i];
    const prev = candles[i - 1].close;
    const tr = Math.max(c.high - c.low, Math.abs(c.high - prev), Math.abs(c.low - prev));
    sum += tr;
  }
  return Number((sum / period).toFixed(2));
}

interface SimulatorViewProps {
  paperCash: number;
  setPaperCash: React.Dispatch<React.SetStateAction<number>>;
  positions: PaperPosition[];
  setPositions: React.Dispatch<React.SetStateAction<PaperPosition[]>>;
  pendingOrders: PendingOrder[];
  setPendingOrders: React.Dispatch<React.SetStateAction<PendingOrder[]>>;
  closedTrades: ClosedTrade[];
  setClosedTrades: React.Dispatch<React.SetStateAction<ClosedTrade[]>>;
  onExportToJournal: (trade: ClosedTrade) => void;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({
  paperCash,
  setPaperCash,
  positions,
  setPositions,
  pendingOrders,
  setPendingOrders,
  closedTrades,
  setClosedTrades,
  onExportToJournal,
}) => {
  const [symbols, setSymbols] = useState<MarketSymbol[]>(FALLBACK_SYMBOLS);
  const [selectedSymbol, setSelectedSymbol] = useState<string>('FPT.VN');
  const [allCandles, setAllCandles] = useState<Candle[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(140);
  const [dataSource, setDataSource] = useState<string>('loading');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playSpeedMs, setPlaySpeedMs] = useState<number>(900);

  // Indicator toggles
  const [showEma20, setShowEma20] = useState(true);
  const [showEma50, setShowEma50] = useState(true);
  const [showSma200, setShowSma200] = useState(false);
  const [showBB, setShowBB] = useState(false);

  // Order form
  const [side, setSide] = useState<OrderSide>('BUY');
  const [orderType, setOrderType] = useState<OrderType>('MP');
  const [qty, setQty] = useState<string>('100');
  const [limitPrice, setLimitPrice] = useState<string>('');
  const [stopLoss, setStopLoss] = useState<string>('');
  const [takeProfit, setTakeProfit] = useState<string>('');
  const [trailingPct, setTrailingPct] = useState<string>('');
  const [leverage, setLeverage] = useState<number>(1);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [bottomTab, setBottomTab] = useState<'positions' | 'pending' | 'history'>('positions');

  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const ema20Ref = useRef<ISeriesApi<'Line'> | null>(null);
  const ema50Ref = useRef<ISeriesApi<'Line'> | null>(null);
  const sma200Ref = useRef<ISeriesApi<'Line'> | null>(null);
  const bbUpRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbDnRef = useRef<ISeriesApi<'Line'> | null>(null);

  const symMeta = useMemo(
    () => symbols.find((s) => s.symbol === selectedSymbol) || FALLBACK_SYMBOLS[0],
    [symbols, selectedSymbol]
  );

  // Conversion factor to unify Paper Account in USD (~25,000 VND = 1 USD; VN30F = 100k VND/pt ≈ 4 USD/pt)
  const toUsdRate = symMeta.currency === 'VND' ? 1 / 25000 : symMeta.currency === 'PTS' ? 4 : 1;

  // Load symbol list once (local API -> static snapshot -> built-in fallback)
  useEffect(() => {
    fetch('/api/market/symbols')
      .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('application/json') ? r.json() : null))
      .then((d) => {
        if (d?.symbols?.length) setSymbols(d.symbols);
      })
      .catch(() => {});
  }, []);

  // Load OHLCV whenever selectedSymbol changes (Browser Live Binance -> Local API -> Real Snapshot JSON -> Fallback)
  useEffect(() => {
    let cancelled = false;
    setIsPlaying(false);
    setDataSource('loading');

    const loadCandles = async () => {
      // 1. Live Binance directly in browser for Crypto (CORS enabled globally!)
      if (symMeta.market === 'CRYPTO' || selectedSymbol.endsWith('USDT')) {
        try {
          const r = await fetch(
            `https://api.binance.com/api/v3/klines?symbol=${encodeURIComponent(selectedSymbol)}&interval=1d&limit=200`
          );
          if (r.ok) {
            const raw = await r.json();
            if (!cancelled && Array.isArray(raw) && raw.length > 30) {
              const candles: Candle[] = raw.map((row: any[]) => ({
                time: Math.floor(Number(row[0]) / 1000),
                open: Number(parseFloat(row[1]).toFixed(2)),
                high: Number(parseFloat(row[2]).toFixed(2)),
                low: Number(parseFloat(row[3]).toFixed(2)),
                close: Number(parseFloat(row[4]).toFixed(2)),
                volume: Number(parseFloat(row[5]).toFixed(2)),
              }));
              setAllCandles(candles);
              setVisibleCount(Math.min(140, candles.length - 10));
              setDataSource('binance_live');
              return;
            }
          }
        } catch {}
      }

      // 2. Try local FastAPI backend if running locally
      try {
        const r = await fetch(`/api/market/ohlcv?symbol=${encodeURIComponent(selectedSymbol)}&interval=1d&limit=200`);
        if (r.ok && (r.headers.get('content-type') || '').includes('application/json')) {
          const d = await r.json();
          if (!cancelled && d?.candles?.length > 30) {
            setAllCandles(d.candles);
            setVisibleCount(Math.min(140, d.candles.length - 10));
            setDataSource(d.source || 'live');
            return;
          }
        }
      } catch {}

      // 3. Static bundled real market snapshot (updated daily by GitHub Actions!)
      try {
        const r = await fetch('./data/market_snapshots.json');
        if (r.ok) {
          const snap = await r.json();
          const entry = snap?.ohlcv?.[selectedSymbol];
          if (!cancelled && entry?.candles?.length > 30) {
            setAllCandles(entry.candles);
            setVisibleCount(Math.min(140, entry.candles.length - 10));
            setDataSource(entry.source || 'yahoo_live');
            return;
          }
        }
      } catch {}

      // 4. Deterministic realistic fallback
      if (!cancelled) {
        const fb = generateLocalFallback(symMeta, 200);
        setAllCandles(fb);
        setVisibleCount(140);
        setDataSource('client_simulated');
      }
    };

    loadCandles();

    // Set sensible default quantity per market
    if (symMeta.market === 'VN_STOCK') setQty('200');
    else if (symMeta.market === 'CRYPTO') setQty(symMeta.symbol === 'BTCUSDT' ? '0.1' : '1');
    else if (symMeta.market === 'VN_DERIVATIVE') setQty('2');
    else setQty('20');
    setLeverage(1);
    setLimitPrice('');
    setStopLoss('');
    setTakeProfit('');
    setTrailingPct('');

    return () => {
      cancelled = true;
    };
  }, [selectedSymbol]);

  const visibleCandles = useMemo(
    () => allCandles.slice(0, visibleCount),
    [allCandles, visibleCount]
  );

  const lastCandle = visibleCandles[visibleCandles.length - 1];
  const prevCandle = visibleCandles[visibleCandles.length - 2];
  const currentPrice = lastCandle?.close ?? symMeta.basePrice;
  const priceChangePct = prevCandle
    ? ((currentPrice - prevCandle.close) / prevCandle.close) * 100
    : 0;
  const rsi14 = useMemo(() => calcRSI(visibleCandles, 14), [visibleCandles]);
  const atr14 = useMemo(() => calcATR(visibleCandles, 14), [visibleCandles]);

  // Pre-fill limitPrice when switching to LO/STOP_LIMIT
  useEffect(() => {
    if ((orderType === 'LO' || orderType === 'STOP_LIMIT') && !limitPrice && currentPrice) {
      setLimitPrice(String(currentPrice));
    }
  }, [orderType, currentPrice]);

  // Initialize TradingView Lightweight Chart
  useEffect(() => {
    if (!chartContainerRef.current) return;
    const getChartHeight = () => (window.innerWidth < 640 ? 300 : 410);
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#0b101d' },
        textColor: '#94a3b8',
      },
      grid: {
        vertLines: { color: '#172033' },
        horzLines: { color: '#172033' },
      },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: '#1e293b' },
      timeScale: { borderColor: '#1e293b', timeVisible: true },
      width: chartContainerRef.current.clientWidth,
      height: getChartHeight(),
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#f43f5e',
      borderVisible: false,
      wickUpColor: '#10b981',
      wickDownColor: '#f43f5e',
    });

    const volSeries = chart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '',
    });
    volSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.82, bottom: 0 },
    });

    const ema20 = chart.addLineSeries({ color: '#38bdf8', lineWidth: 2, title: 'EMA 20' });
    const ema50 = chart.addLineSeries({ color: '#f59e0b', lineWidth: 2, title: 'EMA 50' });
    const sma200 = chart.addLineSeries({ color: '#a855f7', lineWidth: 2, title: 'SMA 200' });
    const bbUp = chart.addLineSeries({ color: '#64748b', lineWidth: 1, lineStyle: 2 });
    const bbDn = chart.addLineSeries({ color: '#64748b', lineWidth: 1, lineStyle: 2 });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volSeriesRef.current = volSeries;
    ema20Ref.current = ema20;
    ema50Ref.current = ema50;
    sma200Ref.current = sma200;
    bbUpRef.current = bbUp;
    bbDnRef.current = bbDn;

    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: getChartHeight(),
        });
      }
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(chartContainerRef.current);
    window.addEventListener('resize', handleResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  // Update chart series on visibleCandles / indicator toggles
  useEffect(() => {
    if (!candleSeriesRef.current || !visibleCandles.length) return;
    candleSeriesRef.current.setData(
      visibleCandles.map((c) => ({
        time: c.time as UTCTimestamp,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }))
    );
    volSeriesRef.current?.setData(
      visibleCandles.map((c) => ({
        time: c.time as UTCTimestamp,
        value: c.volume,
        color: c.close >= c.open ? 'rgba(16,185,129,0.28)' : 'rgba(244,63,94,0.28)',
      }))
    );
    ema20Ref.current?.setData(showEma20 ? calcEMA(visibleCandles, 20) : []);
    ema50Ref.current?.setData(showEma50 ? calcEMA(visibleCandles, 50) : []);
    sma200Ref.current?.setData(showSma200 ? calcSMA(visibleCandles, 100) : []);
    if (showBB) {
      const bb = calcBollinger(visibleCandles, 20, 2);
      bbUpRef.current?.setData(bb.upper);
      bbDnRef.current?.setData(bb.lower);
    } else {
      bbUpRef.current?.setData([]);
      bbDnRef.current?.setData([]);
    }
  }, [visibleCandles, showEma20, showEma50, showSma200, showBB]);

  const showToast = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  // Process a new candle tick for pending orders, SL, TP, Trailing Stop
  const stepForwardOneCandle = () => {
    if (visibleCount >= allCandles.length) {
      // Synthesize a new live continuation candle so replay never stops abruptly!
      const last = allCandles[allCandles.length - 1];
      if (!last) return;
      const shock = (Math.random() - 0.49) * symMeta.volatility * 1.9;
      const round = (v: number) =>
        symMeta.currency === 'VND' ? Math.round(v / 50) * 50 : Number(v.toFixed(2));
      const o = last.close;
      const c = round(Math.max(o * (1 + shock), symMeta.basePrice * 0.2));
      const h = round(Math.max(o, c) * (1 + Math.random() * symMeta.volatility * 0.8));
      const l = round(Math.min(o, c) * (1 - Math.random() * symMeta.volatility * 0.8));
      const nextCandle: Candle = {
        time: last.time + 86400,
        open: o,
        high: Math.max(h, o, c),
        low: Math.min(l, o, c),
        close: c,
        volume: Math.round(last.volume * (0.7 + Math.random() * 0.7)),
      };
      setAllCandles((prev) => [...prev, nextCandle]);
      setVisibleCount((v) => v + 1);
      evaluateBarOnOrders(nextCandle);
      return;
    }
    const nextCandle = allCandles[visibleCount];
    setVisibleCount((v) => v + 1);
    if (nextCandle) evaluateBarOnOrders(nextCandle);
  };

  const evaluateBarOnOrders = (bar: Candle) => {
    // 1. Trigger Pending Orders for current symbol
    setPendingOrders((prevPending) => {
      const remaining: PendingOrder[] = [];
      const filledNow: PaperPosition[] = [];
      let marginToDeduct = 0;

      for (const ord of prevPending) {
        if (ord.symbol !== selectedSymbol) {
          remaining.push(ord);
          continue;
        }
        let filled = false;
        let fillPrice = ord.limitPrice;
        if (ord.orderType === 'ATO') {
          filled = true;
          fillPrice = bar.open;
        } else if (ord.orderType === 'ATC') {
          filled = true;
          fillPrice = bar.close;
        } else if (ord.orderType === 'LO') {
          if (ord.side === 'BUY' && bar.low <= ord.limitPrice) {
            filled = true;
            fillPrice = Math.min(ord.limitPrice, bar.open);
          } else if (ord.side === 'SELL' && bar.high >= ord.limitPrice) {
            filled = true;
            fillPrice = Math.max(ord.limitPrice, bar.open);
          }
        } else if (ord.orderType === 'STOP_LIMIT') {
          if (ord.side === 'BUY' && bar.high >= ord.limitPrice) {
            filled = true;
            fillPrice = Math.max(ord.limitPrice, bar.open);
          } else if (ord.side === 'SELL' && bar.low <= ord.limitPrice) {
            filled = true;
            fillPrice = Math.min(ord.limitPrice, bar.open);
          }
        }

        if (filled) {
          const marginUsd = (fillPrice * ord.qty * toUsdRate) / ord.leverage;
          marginToDeduct += marginUsd;
          filledNow.push({
            id: `pos-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            symbol: ord.symbol,
            display: ord.display,
            currency: ord.currency,
            side: ord.side,
            qty: ord.qty,
            entryPrice: fillPrice,
            leverage: ord.leverage,
            stopLoss: ord.stopLoss,
            takeProfit: ord.takeProfit,
            trailingStopPct: ord.trailingStopPct,
            highestSinceEntry: Math.max(fillPrice, bar.high),
            lowestSinceEntry: Math.min(fillPrice, bar.low),
            openedAt: new Date().toLocaleTimeString('vi-VN'),
            orderType: ord.orderType,
            marginUsed: marginUsd,
          });
        } else {
          remaining.push(ord);
        }
      }

      if (filledNow.length > 0) {
        setPaperCash((c) => c - marginToDeduct);
        setPositions((p) => [...filledNow, ...p]);
        showToast('ok', `Đã khớp ${filledNow.length} lệnh chờ ${selectedSymbol}!`);
      }
      return remaining;
    });

    // 2. Evaluate Open Positions (SL / TP / Trailing Stop)
    setPositions((prevPos) => {
      const stillOpen: PaperPosition[] = [];
      const newlyClosed: ClosedTrade[] = [];
      let cashReturn = 0;

      for (const pos of prevPos) {
        if (pos.symbol !== selectedSymbol) {
          stillOpen.push(pos);
          continue;
        }
        const highPeak = Math.max(pos.highestSinceEntry, bar.high);
        const lowTrough = Math.min(pos.lowestSinceEntry, bar.low);

        // Compute dynamic trailing stop
        let activeSL = pos.stopLoss;
        let usedTrailing = false;
        if (pos.trailingStopPct && pos.trailingStopPct > 0) {
          const trailVal =
            pos.side === 'BUY'
              ? highPeak * (1 - pos.trailingStopPct / 100)
              : lowTrough * (1 + pos.trailingStopPct / 100);
          if (pos.side === 'BUY' && (!activeSL || trailVal > activeSL)) {
            activeSL = Number(trailVal.toFixed(2));
            usedTrailing = true;
          } else if (pos.side === 'SELL' && (!activeSL || trailVal < activeSL)) {
            activeSL = Number(trailVal.toFixed(2));
            usedTrailing = true;
          }
        }

        let exitPrice: number | null = null;
        let reason: ClosedTrade['exitReason'] = 'Manual';

        if (pos.side === 'BUY') {
          if (activeSL && bar.low <= activeSL) {
            exitPrice = activeSL;
            reason = usedTrailing ? 'Trailing Stop' : 'Stop-Loss';
          } else if (pos.takeProfit && bar.high >= pos.takeProfit) {
            exitPrice = pos.takeProfit;
            reason = 'Take-Profit';
          }
        } else {
          if (activeSL && bar.high >= activeSL) {
            exitPrice = activeSL;
            reason = usedTrailing ? 'Trailing Stop' : 'Stop-Loss';
          } else if (pos.takeProfit && bar.low <= pos.takeProfit) {
            exitPrice = pos.takeProfit;
            reason = 'Take-Profit';
          }
        }

        if (exitPrice !== null) {
          const diff = pos.side === 'BUY' ? exitPrice - pos.entryPrice : pos.entryPrice - exitPrice;
          const pnlUsd = diff * pos.qty * toUsdRate;
          const pnlPct = (pnlUsd / Math.max(pos.marginUsed, 1)) * 100;
          const riskDist = pos.stopLoss ? Math.abs(pos.entryPrice - pos.stopLoss) : 0;
          const rMult = riskDist > 0 ? Number((diff / riskDist).toFixed(2)) : undefined;

          cashReturn += pos.marginUsed + pnlUsd;
          newlyClosed.push({
            id: `trd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            symbol: pos.symbol,
            display: pos.display,
            currency: pos.currency,
            side: pos.side,
            orderType: pos.orderType,
            qty: pos.qty,
            entryPrice: pos.entryPrice,
            exitPrice,
            leverage: pos.leverage,
            pnl: Number(pnlUsd.toFixed(2)),
            pnlPct: Number(pnlPct.toFixed(2)),
            rMultiple: rMult,
            exitReason: reason,
            openedAt: pos.openedAt,
            closedAt: new Date().toLocaleTimeString('vi-VN'),
          });
        } else {
          stillOpen.push({ ...pos, highestSinceEntry: highPeak, lowestSinceEntry: lowTrough });
        }
      }

      if (newlyClosed.length > 0) {
        setPaperCash((c) => c + cashReturn);
        setClosedTrades((h) => [...newlyClosed, ...h]);
        const first = newlyClosed[0];
        showToast(
          first.pnl >= 0 ? 'ok' : 'err',
          `${first.exitReason} kích hoạt cho ${first.display}: ${first.pnl >= 0 ? '+' : ''}$${first.pnl.toFixed(2)}`
        );
      }
      return stillOpen;
    });
  };

  // Auto-replay timer
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      stepForwardOneCandle();
    }, playSpeedMs);
    return () => clearInterval(id);
  }, [isPlaying, playSpeedMs, visibleCount, allCandles, selectedSymbol]);

  const parsedQty = parseFloat(qty) || 0;
  const parsedLimit = parseFloat(limitPrice) || currentPrice;
  const parsedSL = stopLoss ? parseFloat(stopLoss) : undefined;
  const parsedTP = takeProfit ? parseFloat(takeProfit) : undefined;
  const parsedTrail = trailingPct ? parseFloat(trailingPct) : undefined;

  const estExecPrice =
    orderType === 'LO' || orderType === 'STOP_LIMIT' ? parsedLimit : currentPrice;
  const notionalUsd = estExecPrice * parsedQty * toUsdRate;
  const marginRequiredUsd = notionalUsd / leverage;

  const estRiskUsd =
    parsedSL && parsedQty > 0
      ? Math.abs(estExecPrice - parsedSL) * parsedQty * toUsdRate
      : 0;
  const estRewardUsd =
    parsedTP && parsedQty > 0
      ? Math.abs(parsedTP - estExecPrice) * parsedQty * toUsdRate
      : 0;
  const rrRatio = estRiskUsd > 0 && estRewardUsd > 0 ? estRewardUsd / estRiskUsd : 0;

  const handlePlaceOrder = () => {
    if (parsedQty <= 0) {
      showToast('err', 'Khối lượng phải lớn hơn 0.');
      return;
    }
    if (symMeta.market === 'VN_STOCK' && parsedQty % 100 !== 0) {
      showToast('err', 'Sàn HOSE/HNX yêu cầu lô chẵn bội số 100 cổ phiếu (100, 200, 500...)!');
      return;
    }
    if (symMeta.market === 'VN_STOCK' && side === 'SELL') {
      showToast('err', 'Chứng khoán cơ sở VN hiện chưa hỗ trợ Bán khống (Short). Hãy chuyển sang VN30F1M, Cổ phiếu Mỹ hoặc Crypto để thử Short!');
      return;
    }
    if (marginRequiredUsd > paperCash) {
      showToast('err', `Không đủ sức mua! Cần $${marginRequiredUsd.toFixed(0)} nhưng tiền mặt khả dụng chỉ còn $${paperCash.toFixed(0)}.`);
      return;
    }
    if (parsedSL) {
      if (side === 'BUY' && parsedSL >= estExecPrice) {
        showToast('err', 'Lệnh MUA (Long) phải đặt Stop-Loss THẤP HƠN giá vào lệnh!');
        return;
      }
      if (side === 'SELL' && parsedSL <= estExecPrice) {
        showToast('err', 'Lệnh BÁN KHỐNG (Short) phải đặt Stop-Loss CAO HƠN giá vào lệnh!');
        return;
      }
    }

    const isImmediate = orderType === 'MP' || orderType === 'MTL' || orderType === 'MAK' || orderType === 'MOK';
    if (isImmediate) {
      const slippage = side === 'BUY' ? 1.0005 : 0.9995;
      const fillPrice =
        symMeta.currency === 'VND'
          ? Math.round((currentPrice * slippage) / 50) * 50
          : Number((currentPrice * slippage).toFixed(2));
      const realMargin = (fillPrice * parsedQty * toUsdRate) / leverage;

      const newPos: PaperPosition = {
        id: `pos-${Date.now()}`,
        symbol: symMeta.symbol,
        display: symMeta.display,
        currency: symMeta.currency,
        side,
        qty: parsedQty,
        entryPrice: fillPrice,
        leverage,
        stopLoss: parsedSL,
        takeProfit: parsedTP,
        trailingStopPct: parsedTrail,
        highestSinceEntry: fillPrice,
        lowestSinceEntry: fillPrice,
        openedAt: new Date().toLocaleTimeString('vi-VN'),
        orderType,
        marginUsed: realMargin,
      };
      setPaperCash((c) => c - realMargin);
      setPositions((prev) => [newPos, ...prev]);
      showToast('ok', `Đã khớp lệnh ${orderType} ${side === 'BUY' ? 'MUA' : 'SHORT'} ${parsedQty} ${symMeta.display} @ ${fillPrice.toLocaleString()}`);
    } else {
      const newPending: PendingOrder = {
        id: `ord-${Date.now()}`,
        symbol: symMeta.symbol,
        display: symMeta.display,
        currency: symMeta.currency,
        side,
        orderType,
        qty: parsedQty,
        limitPrice: parsedLimit,
        stopLoss: parsedSL,
        takeProfit: parsedTP,
        trailingStopPct: parsedTrail,
        leverage,
        createdAt: new Date().toLocaleTimeString('vi-VN'),
      };
      setPendingOrders((prev) => [newPending, ...prev]);
      setBottomTab('pending');
      showToast('ok', `Đã treo lệnh chờ ${orderType} ${side} ${parsedQty} ${symMeta.display}. Bấm Play hoặc +1 Nến để mô phỏng khớp!`);
    }
  };

  const handleClosePosition = (pos: PaperPosition) => {
    const rate = pos.currency === 'VND' ? 1 / 25000 : pos.currency === 'PTS' ? 4 : 1;
    const exitP = pos.symbol === selectedSymbol ? currentPrice : pos.entryPrice;
    const diff = pos.side === 'BUY' ? exitP - pos.entryPrice : pos.entryPrice - exitP;
    const pnlUsd = diff * pos.qty * rate;
    const pnlPct = (pnlUsd / Math.max(pos.marginUsed, 1)) * 100;
    const riskDist = pos.stopLoss ? Math.abs(pos.entryPrice - pos.stopLoss) : 0;
    const rMult = riskDist > 0 ? Number((diff / riskDist).toFixed(2)) : undefined;

    const trade: ClosedTrade = {
      id: `trd-${Date.now()}`,
      symbol: pos.symbol,
      display: pos.display,
      currency: pos.currency,
      side: pos.side,
      orderType: pos.orderType,
      qty: pos.qty,
      entryPrice: pos.entryPrice,
      exitPrice: exitP,
      leverage: pos.leverage,
      pnl: Number(pnlUsd.toFixed(2)),
      pnlPct: Number(pnlPct.toFixed(2)),
      rMultiple: rMult,
      exitReason: 'Manual',
      openedAt: pos.openedAt,
      closedAt: new Date().toLocaleTimeString('vi-VN'),
    };
    setPositions((prev) => prev.filter((p) => p.id !== pos.id));
    setPaperCash((c) => c + pos.marginUsed + pnlUsd);
    setClosedTrades((h) => [trade, ...h]);
    showToast(pnlUsd >= 0 ? 'ok' : 'err', `Đã đóng ${pos.display}: ${pnlUsd >= 0 ? '+' : ''}$${pnlUsd.toFixed(2)}`);
  };

  const totalUnrealizedUsd = positions.reduce((sum, p) => {
    const rate = p.currency === 'VND' ? 1 / 25000 : p.currency === 'PTS' ? 4 : 1;
    const mark = p.symbol === selectedSymbol ? currentPrice : p.entryPrice;
    const diff = p.side === 'BUY' ? mark - p.entryPrice : p.entryPrice - mark;
    return sum + diff * p.qty * rate;
  }, 0);
  const totalMarginUsed = positions.reduce((sum, p) => sum + p.marginUsed, 0);
  const totalEquity = paperCash + totalMarginUsed + totalUnrealizedUsd;

  return (
    <div className="space-y-4">
      {/* Top Symbol & Account Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#0d1321] border border-slate-800">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:flex-wrap">
          {symbols.map((s) => (
            <button
              key={s.symbol}
              onClick={() => setSelectedSymbol(s.symbol)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                selectedSymbol === s.symbol
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {s.display}
              <span className="ml-1 text-[10px] opacity-60">{s.exchange}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 lg:flex items-center gap-2 lg:gap-4 text-[11px] sm:text-xs pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-800/80">
          <div>
            <div className="text-slate-400 lg:inline">Tài sản: </div>
            <span className="font-mono font-bold text-white">${totalEquity.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
          </div>
          <div>
            <div className="text-slate-400 lg:inline">Tiền mặt: </div>
            <span className="font-mono font-semibold text-sky-400">${paperCash.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
          </div>
          <div>
            <div className="text-slate-400 lg:inline">Lãi/Lỗ: </div>
            <span className={`font-mono font-bold ${totalUnrealizedUsd >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {totalUnrealizedUsd >= 0 ? '+' : ''}${totalUnrealizedUsd.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
            toast.type === 'ok'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
          }`}
        >
          {toast.type === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
          {toast.text}
        </div>
      )}

      {/* Main Chart + Order Ticket */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Chart Column */}
        <div className="xl:col-span-8 rounded-2xl bg-[#0d1321] border border-slate-800 p-4 space-y-3">
          {/* Chart Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-white">{symMeta.name}</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {symMeta.settlement}
                </span>
                {symMeta.priceBandPct && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">
                    Biên độ ±{symMeta.priceBandPct}%
                  </span>
                )}
                <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">
                  {dataSource.includes('live') ? 'Dữ liệu Thị trường Thực' : 'Dữ liệu Mô phỏng Thực tế'}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1 text-xs">
                <span className="text-xl font-mono font-extrabold text-white">
                  {currentPrice.toLocaleString()} {symMeta.currency}
                </span>
                <span className={`font-mono font-bold ${priceChangePct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {priceChangePct >= 0 ? '+' : ''}
                  {priceChangePct.toFixed(2)}%
                </span>
                <span className="text-slate-400 font-mono">RSI(14): <strong className={rsi14 > 70 ? 'text-rose-400' : rsi14 < 30 ? 'text-emerald-400' : 'text-slate-200'}>{rsi14}</strong></span>
                <span className="text-slate-400 font-mono">ATR(14): <strong className="text-slate-200">{atr14}</strong></span>
              </div>
            </div>

            {/* Replay Controls */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  isPlaying
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Tạm dừng' : 'Chạy Replay'}
              </button>
              <button
                onClick={stepForwardOneCandle}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
                title="Tiến thêm 1 cây nến"
              >
                <SkipForward className="w-3.5 h-3.5" /> +1 Nến
              </button>
              <select
                value={playSpeedMs}
                onChange={(e) => setPlaySpeedMs(Number(e.target.value))}
                className="bg-slate-900 border border-slate-700 rounded-xl px-2 py-1.5 text-xs text-slate-300"
              >
                <option value={1400}>0.5x</option>
                <option value={900}>1x</option>
                <option value={450}>2x</option>
                <option value={200}>4x</option>
              </select>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setPaperCash(100000);
                  setPositions([]);
                  setPendingOrders([]);
                  showToast('ok', 'Đã reset tài khoản Paper Trading về $100,000!');
                }}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                title="Reset tài khoản giả lập"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Indicator Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500">Chỉ báo:</span>
            <button
              onClick={() => setShowEma20((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border ${showEma20 ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
            >
              EMA 20
            </button>
            <button
              onClick={() => setShowEma50((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border ${showEma50 ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
            >
              EMA 50
            </button>
            <button
              onClick={() => setShowSma200((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border ${showSma200 ? 'bg-purple-500/20 border-purple-500/40 text-purple-300' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
            >
              SMA 100
            </button>
            <button
              onClick={() => setShowBB((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border ${showBB ? 'bg-slate-700 border-slate-500 text-slate-200' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
            >
              Bollinger Bands (20,2)
            </button>
          </div>

          {/* Chart Canvas */}
          <div ref={chartContainerRef} className="w-full rounded-xl overflow-hidden border border-slate-800" />
        </div>

        {/* Order Ticket Column */}
        <div className="xl:col-span-4 rounded-2xl bg-[#0d1321] border border-slate-800 p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Phiếu Đặt Lệnh Thực Chiến</h3>
            <span className="text-[11px] font-mono text-slate-400">Lô tối thiểu: {symMeta.lotSize}</span>
          </div>

          {/* Side Buy/Sell */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setSide('BUY')}
              className={`py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 border transition ${
                side === 'BUY'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4" /> MUA / LONG
            </button>
            <button
              onClick={() => setSide('SELL')}
              className={`py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 border transition ${
                side === 'SELL'
                  ? 'bg-rose-500 text-white border-rose-400'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <TrendingDown className="w-4 h-4" /> BÁN / SHORT
            </button>
          </div>

          {/* Order Type Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Loại Lệnh</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['MP', 'LO', 'ATO', 'ATC', 'MTL', 'MAK', 'MOK', 'STOP_LIMIT'] as OrderType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setOrderType(t)}
                  className={`py-1.5 rounded-lg text-[11px] font-bold border transition ${
                    orderType === t
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/50'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="mt-2 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
              <span>{ORDER_HELP[orderType]}</span>
            </div>
          </div>

          {/* Qty & Price */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Khối lượng</label>
              <input
                type="number"
                step={symMeta.lotSize}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-white focus:border-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                {orderType === 'LO' || orderType === 'STOP_LIMIT' ? `Giá ${orderType}` : 'Giá ước tính'}
              </label>
              <input
                type="number"
                disabled={orderType !== 'LO' && orderType !== 'STOP_LIMIT'}
                value={orderType === 'LO' || orderType === 'STOP_LIMIT' ? limitPrice : currentPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-white disabled:opacity-60 focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          {/* SL / TP / Trailing */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] text-rose-400 font-semibold mb-1">Stop-Loss</label>
              <input
                type="number"
                placeholder={side === 'BUY' ? String(Math.round((currentPrice - atr14 * 1.5) * 100) / 100) : ''}
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:border-rose-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-emerald-400 font-semibold mb-1">Take-Profit</label>
              <input
                type="number"
                placeholder={side === 'BUY' ? String(Math.round((currentPrice + atr14 * 3) * 100) / 100) : ''}
                value={takeProfit}
                onChange={(e) => setTakeProfit(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:border-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-amber-400 font-semibold mb-1">Trailing %</label>
              <input
                type="number"
                placeholder="VD: 3"
                value={trailingPct}
                onChange={(e) => setTrailingPct(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:border-amber-500 outline-none"
              />
            </div>
          </div>

          {/* Quick ATR SL/TP Autofill */}
          <button
            onClick={() => {
              const dist = Math.max(atr14 * 1.5, currentPrice * 0.03);
              const round = (v: number) =>
                symMeta.currency === 'VND' ? Math.round(v / 50) * 50 : Number(v.toFixed(2));
              if (side === 'BUY') {
                setStopLoss(String(round(estExecPrice - dist)));
                setTakeProfit(String(round(estExecPrice + dist * 2.5)));
              } else {
                setStopLoss(String(round(estExecPrice + dist)));
                setTakeProfit(String(round(estExecPrice - dist * 2.5)));
              }
            }}
            className="w-full py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-[11px] font-semibold text-sky-300 border border-slate-700"
          >
            Tự động gợi ý SL (1.5× ATR) & TP (R:R 1:2.5)
          </button>

          {/* Leverage */}
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-400">Đòn bẩy (Margin / Leverage)</span>
              <span className={`font-mono font-bold ${leverage > 2 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {leverage}x {leverage > 2 && '⚠️ Rủi ro cao!'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={symMeta.market === 'VN_STOCK' ? 2 : 10}
              value={leverage}
              onChange={(e) => setLeverage(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Pre-trade Risk Summary */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Ký quỹ cần (quy đổi USD):</span>
              <span className="font-mono text-white font-semibold">${marginRequiredUsd.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Rủi ro nếu dính SL:</span>
              <span className={`font-mono font-bold ${estRiskUsd > totalEquity * 0.02 ? 'text-rose-400' : 'text-amber-300'}`}>
                {estRiskUsd > 0
                  ? `-$${estRiskUsd.toFixed(2)} (${((estRiskUsd / totalEquity) * 100).toFixed(2)}% vốn)`
                  : 'Chưa đặt SL ⚠️'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Tỷ lệ R:R dự kiến:</span>
              <span className={`font-mono font-bold ${rrRatio >= 2 ? 'text-emerald-400' : 'text-slate-300'}`}>
                {rrRatio > 0 ? `1 : ${rrRatio.toFixed(2)}` : '—'}
              </span>
            </div>
          </div>

          {!parsedSL && (
            <div className="flex items-center gap-2 text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/25 px-2.5 py-2 rounded-lg">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              Mentor nhắc: Luôn điền Stop-Loss trước khi vào lệnh để rèn kỷ luật!
            </div>
          )}

          <button
            onClick={handlePlaceOrder}
            className={`w-full py-3 rounded-xl font-extrabold text-sm transition ${
              side === 'BUY'
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-rose-500 hover:bg-rose-400 text-white'
            }`}
          >
            ĐẶT LỆNH {orderType} • {side === 'BUY' ? 'MUA' : 'SHORT'} {symMeta.display}
          </button>
        </div>
      </div>

      {/* Bottom Positions / Pending / History Tabs */}
      <div className="rounded-2xl bg-[#0d1321] border border-slate-800 p-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-3">
          <button
            onClick={() => setBottomTab('positions')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              bottomTab === 'positions' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'
            }`}
          >
            Vị thế đang mở ({positions.length})
          </button>
          <button
            onClick={() => setBottomTab('pending')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              bottomTab === 'pending' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-white'
            }`}
          >
            Lệnh chờ khớp ({pendingOrders.length})
          </button>
          <button
            onClick={() => setBottomTab('history')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              bottomTab === 'history' ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400 hover:text-white'
            }`}
          >
            Lịch sử đã đóng ({closedTrades.length})
          </button>
        </div>

        {bottomTab === 'positions' && (
          <div className="overflow-x-auto">
            {positions.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                Chưa có vị thế nào đang mở. Hãy đặt lệnh ở bảng bên phải và bấm "Chạy Replay" hoặc "+1 Nến" để xem thị trường chạy!
              </p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2 pr-3">Mã</th>
                    <th className="py-2 pr-3">Chiều / Lệnh</th>
                    <th className="py-2 pr-3">KL</th>
                    <th className="py-2 pr-3">Giá Vào</th>
                    <th className="py-2 pr-3">SL / TP / Trail</th>
                    <th className="py-2 pr-3">Lãi/Lỗ (USD)</th>
                    <th className="py-2 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {positions.map((p) => {
                    const rate = p.currency === 'VND' ? 1 / 25000 : p.currency === 'PTS' ? 4 : 1;
                    const mark = p.symbol === selectedSymbol ? currentPrice : p.entryPrice;
                    const pnlUsd = (p.side === 'BUY' ? mark - p.entryPrice : p.entryPrice - mark) * p.qty * rate;
                    const roe = (pnlUsd / Math.max(p.marginUsed, 1)) * 100;
                    return (
                      <tr key={p.id}>
                        <td className="py-2.5 pr-3 font-bold text-white">{p.display}</td>
                        <td className="py-2.5 pr-3">
                          <span className={`px-2 py-0.5 rounded font-bold ${p.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                            {p.side} {p.leverage}x
                          </span>
                          <span className="ml-1.5 text-slate-400">{p.orderType}</span>
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-slate-200">{p.qty}</td>
                        <td className="py-2.5 pr-3 font-mono text-slate-200">{p.entryPrice.toLocaleString()}</td>
                        <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-400">
                          SL: {p.stopLoss ?? '—'} | TP: {p.takeProfit ?? '—'} {p.trailingStopPct ? `| Trail ${p.trailingStopPct}%` : ''}
                        </td>
                        <td className={`py-2.5 pr-3 font-mono font-bold ${pnlUsd >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {pnlUsd >= 0 ? '+' : ''}${pnlUsd.toFixed(2)} ({roe >= 0 ? '+' : ''}{roe.toFixed(1)}%)
                        </td>
                        <td className="py-2.5 text-right">
                          <button
                            onClick={() => handleClosePosition(p)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-500/30 hover:text-rose-200 text-slate-200 font-semibold"
                          >
                            Đóng lệnh
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        )}

        {bottomTab === 'pending' && (
          <div className="overflow-x-auto">
            {pendingOrders.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">Không có lệnh chờ nào.</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2 pr-3">Mã</th>
                    <th className="py-2 pr-3">Loại Lệnh</th>
                    <th className="py-2 pr-3">KL</th>
                    <th className="py-2 pr-3">Giá Chờ</th>
                    <th className="py-2 text-right">Hủy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {pendingOrders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-2.5 pr-3 font-bold text-white">{o.display}</td>
                      <td className="py-2.5 pr-3 font-semibold text-sky-300">{o.orderType} • {o.side}</td>
                      <td className="py-2.5 pr-3 font-mono">{o.qty}</td>
                      <td className="py-2.5 pr-3 font-mono">{o.limitPrice.toLocaleString()}</td>
                      <td className="py-2.5 text-right">
                        <button
                          onClick={() => setPendingOrders((prev) => prev.filter((x) => x.id !== o.id))}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-500/30 text-slate-300"
                        >
                          Hủy lệnh
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {bottomTab === 'history' && (
          <div className="overflow-x-auto">
            {closedTrades.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">Chưa có lệnh nào đã đóng.</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2 pr-3">Mã</th>
                    <th className="py-2 pr-3">Chiều</th>
                    <th className="py-2 pr-3">Vào → Ra</th>
                    <th className="py-2 pr-3">Lý do đóng</th>
                    <th className="py-2 pr-3">P&L (USD)</th>
                    <th className="py-2 pr-3">R-Multiple</th>
                    <th className="py-2 text-right">Nhật ký</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {closedTrades.map((t) => (
                    <tr key={t.id}>
                      <td className="py-2.5 pr-3 font-bold text-white">{t.display}</td>
                      <td className="py-2.5 pr-3">{t.side} ({t.orderType})</td>
                      <td className="py-2.5 pr-3 font-mono text-slate-300">
                        {t.entryPrice.toLocaleString()} → {t.exitPrice.toLocaleString()}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-400">{t.exitReason}</td>
                      <td className={`py-2.5 pr-3 font-mono font-bold ${t.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.pnl >= 0 ? '+' : ''}${t.pnl.toFixed(2)} ({t.pnlPct >= 0 ? '+' : ''}{t.pnlPct}%)
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-200">
                        {t.rMultiple !== undefined ? `${t.rMultiple >= 0 ? '+' : ''}${t.rMultiple}R` : '—'}
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          onClick={() => {
                            onExportToJournal(t);
                            showToast('ok', `Đã chuyển lệnh ${t.display} sang Nhật Ký Giao Dịch!`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 inline-flex items-center gap-1"
                        >
                          <BookOpenCheck className="w-3.5 h-3.5" /> Lưu Nhật Ký
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
