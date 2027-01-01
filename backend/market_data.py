import math
import time
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List
import httpx

SYMBOLS: List[Dict[str, Any]] = [
    {
        "symbol": "FPT.VN",
        "display": "FPT",
        "name": "CTCP FPT (HOSE)",
        "market": "VN_STOCK",
        "exchange": "HOSE",
        "currency": "VND",
        "lotSize": 100,
        "priceBandPct": 7.0,
        "settlement": "T+2.5",
        "basePrice": 132000,
        "volatility": 0.018,
    },
    {
        "symbol": "VCB.VN",
        "display": "VCB",
        "name": "Vietcombank (HOSE)",
        "market": "VN_STOCK",
        "exchange": "HOSE",
        "currency": "VND",
        "lotSize": 100,
        "priceBandPct": 7.0,
        "settlement": "T+2.5",
        "basePrice": 91500,
        "volatility": 0.014,
    },
    {
        "symbol": "HPG.VN",
        "display": "HPG",
        "name": "Tập đoàn Hòa Phát (HOSE)",
        "market": "VN_STOCK",
        "exchange": "HOSE",
        "currency": "VND",
        "lotSize": 100,
        "priceBandPct": 7.0,
        "settlement": "T+2.5",
        "basePrice": 27800,
        "volatility": 0.022,
    },
    {
        "symbol": "VN30F1M",
        "display": "VN30F1M",
        "name": "HĐTL Chỉ số VN30 (Phái sinh)",
        "market": "VN_DERIVATIVE",
        "exchange": "HNX",
        "currency": "PTS",
        "lotSize": 1,
        "priceBandPct": 7.0,
        "settlement": "T+0",
        "basePrice": 1345.0,
        "volatility": 0.015,
    },
    {
        "symbol": "AAPL",
        "display": "AAPL",
        "name": "Apple Inc. (NASDAQ)",
        "market": "US_STOCK",
        "exchange": "NASDAQ",
        "currency": "USD",
        "lotSize": 1,
        "priceBandPct": None,
        "settlement": "T+1",
        "basePrice": 228.5,
        "volatility": 0.017,
    },
    {
        "symbol": "NVDA",
        "display": "NVDA",
        "name": "NVIDIA Corp. (NASDAQ)",
        "market": "US_STOCK",
        "exchange": "NASDAQ",
        "currency": "USD",
        "lotSize": 1,
        "priceBandPct": None,
        "settlement": "T+1",
        "basePrice": 138.0,
        "volatility": 0.032,
    },
    {
        "symbol": "SPY",
        "display": "SPY",
        "name": "SPDR S&P 500 ETF Trust",
        "market": "US_STOCK",
        "exchange": "NYSE Arca",
        "currency": "USD",
        "lotSize": 1,
        "priceBandPct": None,
        "settlement": "T+1",
        "basePrice": 585.0,
        "volatility": 0.011,
    },
    {
        "symbol": "BTCUSDT",
        "display": "BTC/USDT",
        "name": "Bitcoin / Tether (24/7)",
        "market": "CRYPTO",
        "exchange": "Binance",
        "currency": "USDT",
        "lotSize": 0.001,
        "priceBandPct": None,
        "settlement": "T+0",
        "basePrice": 94500.0,
        "volatility": 0.034,
    },
    {
        "symbol": "ETHUSDT",
        "display": "ETH/USDT",
        "name": "Ethereum / Tether (24/7)",
        "market": "CRYPTO",
        "exchange": "Binance",
        "currency": "USDT",
        "lotSize": 0.01,
        "priceBandPct": None,
        "settlement": "T+0",
        "basePrice": 3350.0,
        "volatility": 0.038,
    },
    {
        "symbol": "GC=F",
        "display": "XAU/USD",
        "name": "Vàng Thế Giới (Gold Futures)",
        "market": "COMMODITY",
        "exchange": "COMEX",
        "currency": "USD",
        "lotSize": 1,
        "priceBandPct": None,
        "settlement": "T+0",
        "basePrice": 2680.0,
        "volatility": 0.012,
    },
]

SYMBOL_MAP = {s["symbol"]: s for s in SYMBOLS}

_CACHE: Dict[str, Dict[str, Any]] = {}
CACHE_TTL_SECONDS = 120


def _seeded_rand(seed: int) -> float:
    x = math.sin(seed * 12.9898 + 78.233) * 43758.5453
    return x - math.floor(x)


def generate_realistic_ohlcv(symbol: str, limit: int = 200) -> List[Dict[str, Any]]:
    meta = SYMBOL_MAP.get(
        symbol,
        {"basePrice": 100.0, "volatility": 0.02, "currency": "USD", "market": "US_STOCK"},
    )
    base = float(meta["basePrice"])
    vol = float(meta["volatility"])
    is_vnd = meta.get("currency") == "VND"
    seed_offset = sum(ord(c) * (i + 1) for i, c in enumerate(symbol))

    candles: List[Dict[str, Any]] = []
    price = base * 0.82
    now = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    start_dt = now - timedelta(days=limit + 40)

    regime_drift = 0.0008
    idx = 0
    dt = start_dt
    while len(candles) < limit:
        dt = dt + timedelta(days=1)
        if meta.get("market") != "CRYPTO" and dt.weekday() >= 5:
            continue
        idx += 1
        # Switch market regimes (uptrend, consolidation, pullback, breakout)
        if idx % 38 == 0:
            r_reg = _seeded_rand(seed_offset + idx * 7)
            regime_drift = (r_reg - 0.42) * vol * 0.45

        r1 = _seeded_rand(seed_offset + idx * 13)
        r2 = _seeded_rand(seed_offset + idx * 29)
        r3 = _seeded_rand(seed_offset + idx * 47)
        r4 = _seeded_rand(seed_offset + idx * 71)

        # Approximate normal shock
        shock = (r1 + r2 + r3 - 1.5) * vol * 1.15 + regime_drift
        open_p = price
        close_p = max(open_p * (1 + shock), base * 0.25)

        wick_up = abs(r2 - 0.5) * vol * 1.3 * max(open_p, close_p)
        wick_dn = abs(r4 - 0.5) * vol * 1.3 * min(open_p, close_p)
        high_p = max(open_p, close_p) + wick_up
        low_p = max(min(open_p, close_p) - wick_dn, base * 0.2)

        if is_vnd:
            open_p = round(open_p / 50) * 50
            high_p = round(high_p / 50) * 50
            low_p = round(low_p / 50) * 50
            close_p = round(close_p / 50) * 50
        else:
            digits = 2 if base >= 10 else 4
            open_p = round(open_p, digits)
            high_p = round(high_p, digits)
            low_p = round(low_p, digits)
            close_p = round(close_p, digits)

        high_p = max(high_p, open_p, close_p)
        low_p = min(low_p, open_p, close_p)

        body_ratio = abs(close_p - open_p) / max(open_p, 1e-6)
        volume = int((800_000 + r3 * 2_400_000) * (1 + body_ratio * 28))

        candles.append(
            {
                "time": int(dt.timestamp()),
                "open": open_p,
                "high": high_p,
                "low": low_p,
                "close": close_p,
                "volume": volume,
            }
        )
        price = close_p

    return candles


async def _fetch_binance_klines(symbol: str, interval: str = "1d", limit: int = 200) -> List[Dict[str, Any]]:
    url = "https://api.binance.com/api/v3/klines"
    params = {"symbol": symbol, "interval": interval, "limit": min(limit, 500)}
    async with httpx.AsyncClient(timeout=8.0) as client:
        resp = await client.get(url, params=params)
        resp.raise_for_status()
        raw = resp.json()
    candles = []
    for row in raw:
        candles.append(
            {
                "time": int(row[0] // 1000),
                "open": round(float(row[1]), 2),
                "high": round(float(row[2]), 2),
                "low": round(float(row[3]), 2),
                "close": round(float(row[4]), 2),
                "volume": round(float(row[5]), 2),
            }
        )
    return candles


async def _fetch_yahoo_chart(symbol: str, interval: str = "1d", range_str: str = "1y") -> List[Dict[str, Any]]:
    # Map VN30F1M proxy to ^VNINDEX if requested
    yahoo_sym = "^VNINDEX" if symbol == "VN30F1M" else symbol
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{yahoo_sym}"
    params = {"interval": interval, "range": range_str}
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "application/json",
    }
    async with httpx.AsyncClient(timeout=8.0, headers=headers) as client:
        resp = await client.get(url, params=params)
        resp.raise_for_status()
        data = resp.json()

    result = data.get("chart", {}).get("result", [])
    if not result:
        raise ValueError("Empty Yahoo Finance chart result")
    entry = result[0]
    timestamps = entry.get("timestamp") or []
    quote = (entry.get("indicators", {}).get("quote") or [{}])[0]
    opens = quote.get("open") or []
    highs = quote.get("high") or []
    lows = quote.get("low") or []
    closes = quote.get("close") or []
    volumes = quote.get("volume") or []

    is_vnd = symbol.endswith(".VN")
    candles = []
    seen_times = set()
    for i, ts in enumerate(timestamps):
        if i >= len(closes) or opens[i] is None or closes[i] is None or highs[i] is None or lows[i] is None:
            continue
        t = int(ts)
        if t in seen_times:
            continue
        seen_times.add(t)
        o, h, l, c = float(opens[i]), float(highs[i]), float(lows[i]), float(closes[i])
        if is_vnd:
            o, h, l, c = round(o), round(h), round(l), round(c)
        else:
            o, h, l, c = round(o, 2), round(h, 2), round(l, 2), round(c, 2)
        candles.append(
            {
                "time": t,
                "open": o,
                "high": max(h, o, c),
                "low": min(l, o, c),
                "close": c,
                "volume": int(volumes[i] or 0) if i < len(volumes) else 0,
            }
        )
    if len(candles) < 20:
        raise ValueError("Insufficient Yahoo Finance candles")
    return candles


async def get_ohlcv(symbol: str, interval: str = "1d", limit: int = 200) -> Dict[str, Any]:
    cache_key = f"{symbol}:{interval}:{limit}"
    now = time.time()
    cached = _CACHE.get(cache_key)
    if cached and (now - cached["fetchedAt"] < CACHE_TTL_SECONDS):
        return cached["payload"]

    meta = SYMBOL_MAP.get(symbol, {"symbol": symbol, "display": symbol, "name": symbol, "market": "US_STOCK", "currency": "USD"})
    candles: List[Dict[str, Any]] = []
    source = "live"
    error_note = None

    try:
        if meta.get("market") == "CRYPTO" or symbol.endswith("USDT"):
            b_interval = interval if interval in {"15m", "1h", "4h", "1d", "1w"} else "1d"
            candles = await _fetch_binance_klines(symbol, b_interval, limit)
            source = "binance_live"
        else:
            y_interval = "1d" if interval not in {"1h", "1d", "1wk"} else interval
            y_range = "1mo" if y_interval == "1h" else "1y"
            candles = await _fetch_yahoo_chart(symbol, y_interval, y_range)
            candles = candles[-limit:]
            source = "yahoo_live"
    except Exception as exc:
        candles = generate_realistic_ohlcv(symbol, limit)
        source = "simulated_offline"
        error_note = str(exc)

    payload = {
        "symbol": symbol,
        "meta": meta,
        "interval": interval,
        "source": source,
        "note": error_note,
        "count": len(candles),
        "candles": candles,
    }
    _CACHE[cache_key] = {"fetchedAt": now, "payload": payload}
    return payload
