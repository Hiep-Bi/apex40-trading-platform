import os
from pathlib import Path
from typing import Any, Dict, List
import httpx


def _load_env_file() -> None:
    """Minimal .env loader (no extra dependency required)."""
    for env_path in (Path(__file__).parent / ".env", Path(__file__).parent.parent / ".env"):
        if not env_path.exists():
            continue
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and v and k not in os.environ:
                os.environ[k] = v


_load_env_file()


def is_supabase_configured() -> bool:
    return bool(os.getenv("SUPABASE_URL") and os.getenv("SUPABASE_SERVICE_ROLE_KEY"))


async def sync_articles_to_supabase(articles: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Upsert scraped knowledge articles into Supabase Postgres via PostgREST."""
    url = os.getenv("SUPABASE_URL", "").rstrip("/")
    service_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
    if not url or not service_key or not articles:
        return {"synced": False, "count": 0, "reason": "not_configured"}

    rows = [
        {
            "id": a["id"],
            "source_id": a.get("sourceId", "unknown"),
            "source_name": a.get("sourceName", "Unknown"),
            "category": a.get("category", "Chung"),
            "language": a.get("language", "vi"),
            "title": a.get("title", ""),
            "url": a.get("url", ""),
            "published_at": a.get("publishedAt"),
            "scraped_at": a.get("scrapedAt"),
            "summary": a.get("summary", ""),
            "content": a.get("content", ""),
            "tags": a.get("tags", []),
        }
        for a in articles
    ]

    endpoint = f"{url}/rest/v1/knowledge_articles?on_conflict=id"
    headers = {
        "apikey": service_key,
        "Authorization": f"Bearer {service_key}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(endpoint, headers=headers, json=rows)
            resp.raise_for_status()
        return {"synced": True, "count": len(rows)}
    except Exception as exc:
        return {"synced": False, "count": 0, "error": str(exc)}
