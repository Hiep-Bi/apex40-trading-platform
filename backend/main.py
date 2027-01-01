from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from market_data import SYMBOLS, get_ohlcv
from supabase_sync import is_supabase_configured
from scraper import (
    SOURCES,
    load_knowledge_base,
    run_scraper,
    save_knowledge_base,
    scrape_custom_url,
)

app = FastAPI(
    title="APEX 40 Trading Academy & Data Harvester API",
    version="1.0.0",
    description="Backend cung cấp dữ liệu giá thị trường OHLCV (VN, Mỹ, Crypto, Vàng) và bộ máy cào/tổng hợp tài liệu & tin tức tài chính tự động.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ScrapeRunRequest(BaseModel):
    source_ids: Optional[List[str]] = None


class CustomUrlRequest(BaseModel):
    url: str
    category: Optional[str] = "Tài Liệu Tự Cào"


@app.get("/api/health")
async def health():
    kb = load_knowledge_base()
    return {
        "status": "ok",
        "service": "APEX 40 Trading Backend",
        "articlesCount": len(kb.get("articles", [])),
        "lastUpdated": kb.get("lastUpdated"),
        "supabaseConnected": is_supabase_configured(),
    }


@app.get("/api/market/symbols")
async def market_symbols():
    return {"symbols": SYMBOLS}


@app.get("/api/market/ohlcv")
async def market_ohlcv(
    symbol: str = Query("FPT.VN"),
    interval: str = Query("1d"),
    limit: int = Query(200, ge=30, le=400),
):
    return await get_ohlcv(symbol=symbol, interval=interval, limit=limit)


@app.get("/api/scraper/sources")
async def scraper_sources():
    return {"sources": SOURCES}


@app.post("/api/scraper/run")
async def scraper_run(req: ScrapeRunRequest):
    return await run_scraper(req.source_ids)


@app.post("/api/scraper/fetch-url")
async def scraper_fetch_url(req: CustomUrlRequest):
    try:
        article = await scrape_custom_url(req.url.strip(), req.category or "Tài Liệu Tự Cào")
        return {"status": "ok", "article": article}
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@app.get("/api/scraper/articles")
async def scraper_articles(
    category: Optional[str] = None,
    source_id: Optional[str] = None,
    q: Optional[str] = None,
):
    kb = load_knowledge_base()
    articles = kb.get("articles", [])
    if category and category != "Tất cả":
        articles = [a for a in articles if a.get("category") == category]
    if source_id and source_id != "all":
        articles = [a for a in articles if a.get("sourceId") == source_id]
    if q:
        ql = q.lower().strip()
        articles = [
            a
            for a in articles
            if ql in a.get("title", "").lower()
            or ql in a.get("summary", "").lower()
            or ql in a.get("content", "").lower()
            or any(ql in t.lower() for t in a.get("tags", []))
        ]
    return {
        "lastUpdated": kb.get("lastUpdated"),
        "total": len(articles),
        "articles": articles,
    }


@app.delete("/api/scraper/articles/{article_id}")
async def delete_article(article_id: str):
    kb = load_knowledge_base()
    before = len(kb.get("articles", []))
    kb["articles"] = [a for a in kb.get("articles", []) if a.get("id") != article_id]
    if len(kb["articles"]) == before:
        raise HTTPException(status_code=404, detail="Article not found")
    save_knowledge_base(kb)
    return {"status": "deleted", "remaining": len(kb["articles"])}
