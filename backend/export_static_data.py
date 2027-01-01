import asyncio
import json
import shutil
from datetime import datetime, timezone
from pathlib import Path

from market_data import SYMBOLS, get_ohlcv
from scraper import KB_FILE, run_scraper

ROOT = Path(__file__).parent.parent
PUBLIC_DATA_DIR = ROOT / "frontend" / "public" / "data"
PUBLIC_DATA_DIR.mkdir(parents=True, exist_ok=True)


async def export_all(refresh_scraper: bool = False) -> None:
    if refresh_scraper or not KB_FILE.exists():
        res = await run_scraper()
        print(f"Scraper refreshed: total={res['totalArticles']} fetched={res['fetchedThisRun']}")

    if KB_FILE.exists():
        shutil.copy2(KB_FILE, PUBLIC_DATA_DIR / "scraped_knowledge.json")
        print(f"Copied knowledge base -> {PUBLIC_DATA_DIR / 'scraped_knowledge.json'}")

    snapshots = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "symbols": SYMBOLS,
        "ohlcv": {},
    }

    async def fetch_sym(sym_meta):
        sym = sym_meta["symbol"]
        data = await get_ohlcv(symbol=sym, interval="1d", limit=200)
        return sym, data

    results = await asyncio.gather(*(fetch_sym(s) for s in SYMBOLS))
    for sym, data in results:
        snapshots["ohlcv"][sym] = {
            "source": data["source"],
            "count": data["count"],
            "candles": data["candles"],
        }
        print(f"  {sym:10s} -> {data['source']:18s} ({data['count']} candles)")

    out_file = PUBLIC_DATA_DIR / "market_snapshots.json"
    out_file.write_text(json.dumps(snapshots, ensure_ascii=False), encoding="utf-8")
    print(f"Saved market snapshots -> {out_file}")


if __name__ == "__main__":
    import sys

    do_scrape = "--scrape" in sys.argv
    asyncio.run(export_all(refresh_scraper=do_scrape))
