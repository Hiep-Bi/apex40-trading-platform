import asyncio
import hashlib
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional
from urllib.parse import quote
import xml.etree.ElementTree as ET

import httpx
from bs4 import BeautifulSoup

from supabase_sync import is_supabase_configured, sync_articles_to_supabase

DATA_DIR = Path(__file__).parent / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)
KB_FILE = DATA_DIR / "scraped_knowledge.json"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept-Language": "vi-VN,vi;q=0.9,en-US;q=0.8,en;q=0.7",
}

WIKI_HEADERS = {
    "User-Agent": "APEX40TradingAcademy/1.0 (https://example.org/apex40; educational@example.org)",
    "Accept": "application/json",
}

SOURCES: List[Dict[str, Any]] = [
    {
        "id": "vnexpress_biz",
        "name": "VnExpress — Kinh doanh & Chứng khoán",
        "type": "rss",
        "category": "Tin Thị Trường VN",
        "url": "https://vnexpress.net/rss/kinh-doanh.rss",
        "language": "vi",
        "description": "Tin tức vĩ mô, chứng khoán, ngân hàng, tỷ giá và bất động sản Việt Nam mới nhất.",
    },
    {
        "id": "cafef_home",
        "name": "CafeF — Tài chính & Chứng khoán",
        "type": "rss",
        "category": "Tin Thị Trường VN",
        "url": "https://cafef.vn/home.rss",
        "language": "vi",
        "description": "Nhịp đập thị trường chứng khoán Việt Nam, doanh nghiệp niêm yết và dòng tiền.",
    },
    {
        "id": "cnbc_markets",
        "name": "CNBC — Global Markets & Wall Street",
        "type": "rss",
        "category": "Thị Trường Mỹ & Quốc Tế",
        "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=15839069",
        "language": "en",
        "description": "Bản tin phố Wall, Fed, S&P 500, báo cáo lợi nhuận doanh nghiệp Mỹ (CNBC Investing).",
    },
    {
        "id": "cointelegraph",
        "name": "Cointelegraph — Crypto & Digital Assets",
        "type": "rss",
        "category": "Crypto & Web3",
        "url": "https://cointelegraph.com/rss",
        "language": "en",
        "description": "Tin tức Bitcoin, Ethereum, thanh khoản on-chain và phân tích thị trường Crypto.",
    },
    {
        "id": "wiki_vi",
        "name": "Wikipedia Tiếng Việt — Tài chính & Chứng khoán",
        "type": "wiki_vi",
        "category": "Tài Liệu Nền Tảng",
        "url": "https://vi.wikipedia.org/w/api.php",
        "language": "vi",
        "description": "Tổng hợp bách khoa toàn thư chuẩn hóa về Cổ phiếu, Trái phiếu, ETF, Phái sinh, Phân tích kỹ thuật, Phân tích cơ bản.",
    },
    {
        "id": "wiki_en",
        "name": "Wikipedia English — Institutional Finance & Quant",
        "type": "wiki_en",
        "category": "Tài Liệu Nâng Cao",
        "url": "https://en.wikipedia.org/w/api.php",
        "language": "en",
        "description": "Tài liệu học thuật chuyên sâu: Kelly Criterion, Sharpe Ratio, Modern Portfolio Theory, Wyckoff, Market Maker, Short Selling.",
    },
    {
        "id": "sec_investor",
        "name": "SEC Investor.gov — Hướng dẫn chính thống (Hoa Kỳ)",
        "type": "html_guides",
        "category": "Tài Liệu Chính Thống",
        "url": "https://www.investor.gov/introduction-investing/investing-basics",
        "language": "en",
        "description": "Tài liệu giáo dục nhà đầu tư từ Ủy ban Chứng khoán Hoa Kỳ (SEC): Các loại lệnh, Cổ phiếu, Quỹ chỉ số, Quản trị rủi ro.",
    },
]

WIKI_VI_TOPICS = [
    "Thị trường chứng khoán",
    "Cổ phiếu",
    "Trái phiếu",
    "Phân tích kỹ thuật",
    "Phân tích cơ bản",
    "Biểu đồ hình nến",
    "Quỹ hoán đổi danh mục",
    "Hợp đồng tương lai",
    "Bán khống",
    "Lãi suất kép",
    "Lạm phát",
    "Chỉ số VN-Index",
]

WIKI_EN_TOPICS = [
    "Technical analysis",
    "Fundamental analysis",
    "Candlestick chart",
    "Kelly criterion",
    "Sharpe ratio",
    "Modern portfolio theory",
    "Market maker",
    "Order book",
    "Dow theory",
    "Value investing",
    "Dollar cost averaging",
    "Risk management",
]

SEC_GUIDE_URLS = [
    ("SEC Guide: Types of Orders (Market, Limit, Stop)", "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders"),
    ("SEC Guide: Stocks & Equity Basics", "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"),
    ("SEC Guide: Exchange-Traded Funds (ETFs)", "https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-1"),
]

SEED_ARTICLES: List[Dict[str, Any]] = [
    {
        "id": "seed-vn-rules",
        "sourceId": "curated_core",
        "sourceName": "APEX 40 — Hồ sơ Quy chuẩn Sàn VN",
        "category": "Tài Liệu Chính Thống",
        "language": "vi",
        "title": "Quy chuẩn Giao dịch Chứng khoán Việt Nam: HOSE, HNX, UPCoM, Lệnh ATO/ATC/LO/MP & T+2.5",
        "url": "https://www.hsx.vn",
        "publishedAt": "2026-01-01T00:00:00Z",
        "scrapedAt": "2026-01-01T00:00:00Z",
        "summary": "Tổng hợp đầy đủ khung giờ khớp lệnh, biên độ dao động giá (±7% HOSE, ±10% HNX, ±15% UPCoM), lô chẵn 100 cổ phiếu, nguyên tắc ưu tiên Giá trước - Thời gian sau và chu kỳ thanh toán T+2.5.",
        "content": (
            "1. PHÂN LOẠI 3 SÀN CHỨNG KHOÁN VIỆT NAM:\n"
            "• HOSE (Sở GDCK TP.HCM): Biên độ dao động ±7% so với giá tham chiếu. Khớp lệnh định kỳ mở cửa ATO (09:00–09:15), khớp lệnh liên tục (09:15–11:30 & 13:00–14:30), khớp lệnh định kỳ đóng cửa ATC (14:30–14:45). Sử dụng lệnh LO, ATO, ATC, MP (hoặc MTL theo chuẩn KRX).\n"
            "• HNX (Sở GDCK Hà Nội): Biên độ ±10%. Không có ATO, khớp liên tục từ 09:00–11:30 & 13:00–14:30 (LO, MTL, MAK, MOK), ATC (14:30–14:45) và khớp sau giờ PLO (14:45–15:00).\n"
            "• UPCoM: Biên độ ±15%. Chỉ khớp lệnh liên tục 09:00–15:00 (nghỉ trưa 11:30–13:00), chỉ dùng lệnh LO.\n\n"
            "2. NGUYÊN TẮC KHỚP LỆNH BẤT DI BẤT DỊCH:\n"
            "• Ưu tiên về GIÁ: Lệnh mua giá cao hơn khớp trước; lệnh bán giá thấp hơn khớp trước.\n"
            "• Ưu tiên về THỜI GIAN: Cùng mức giá, lệnh nhập vào hệ thống sớm hơn được ưu tiên khớp trước.\n\n"
            "3. CHU KỲ THANH TOÁN T+2.5:\n"
            "• Mua cổ phiếu ngày T (VD: Thứ 2) → Cổ phiếu về tài khoản vào trưa/đầu giờ chiều ngày T+2 (Thứ 4, từ ~13:00) và có thể bán ngay trong phiên chiều T+2.\n"
            "• Lưu ý quan trọng cho F0: Không thể mua sáng bán chiều (T+0) với cổ phiếu cơ sở VN hiện tại, vì vậy mua đuổi giá trần (FOMO) rủi ro kẹt T+2.5 cực cao nếu thị trường đảo chiều."
        ),
        "tags": ["HOSE", "HNX", "UPCoM", "ATO", "ATC", "T+2.5", "KRX"],
    },
    {
        "id": "seed-us-orders",
        "sourceId": "curated_core",
        "sourceName": "APEX 40 — Cẩm nang Lệnh Quốc Tế & Crypto",
        "category": "Tài Liệu Nền Tảng",
        "language": "vi",
        "title": "Toàn tập Hệ thống Lệnh Chuyên Nghiệp: Limit, Market, Stop-Loss, Stop-Limit, Trailing Stop & OCO",
        "url": "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders",
        "publishedAt": "2026-01-01T00:00:00Z",
        "scrapedAt": "2026-01-01T00:00:00Z",
        "summary": "Cách hoạt động chính xác của từng loại lệnh trên thị trường chứng khoán Mỹ, Crypto và Phái sinh; khi nào nên dùng Limit thay vì Market để tránh trượt giá (Slippage).",
        "content": (
            "1. MARKET ORDER (Lệnh Thị Trường - MP): Khớp ngay lập tức tại mức giá tốt nhất trên sổ lệnh (Order Book). Ưu điểm: chắc chắn khớp. Nhược điểm: chịu trượt giá (slippage) và phí Taker cao hơn, cực kỳ nguy hiểm khi thanh khoản mỏng.\n\n"
            "2. LIMIT ORDER (Lệnh Giới Hạn - LO): Chỉ khớp ở mức giá bạn chỉ định hoặc tốt hơn. Ưu điểm: kiểm soát 100% giá vào, phí Maker thấp hơn. Nhược điểm: có thể không khớp nếu giá không quay lại vùng đặt lệnh.\n\n"
            "3. STOP-LOSS (Stop Market): Khi giá chạm mức Stop (Trigger), hệ thống tự động tung lệnh Market để thoát vị thế ngay lập tức nhằm chặn lỗ. Đây là DÂY AN TOÀN BẮT BUỘC của mọi trader chuyên nghiệp.\n\n"
            "4. STOP-LIMIT: Khi giá chạm Stop, hệ thống đặt một lệnh Limit. Cẩn trọng: nếu thị trường rơi tạo khoảng trống giá (Gap Down), lệnh Stop-Limit có thể KHÔNG KHỚP và khiến bạn gồng lỗ sâu hơn!\n\n"
            "5. TRAILING STOP (Dừng lỗ trượt): Mức cắt lỗ tự động dịch chuyển theo chiều có lợi khi giá đi đúng hướng (theo % hoặc khoảng giá cố định), giúp 'gồng lời tối đa nhưng khóa chặt lợi nhuận'.\n\n"
            "6. OCO (One-Cancels-the-Other): Ghép đồng thời 1 lệnh Chốt lời (Take-Profit Limit) và 1 lệnh Cắt lỗ (Stop-Loss). Một lệnh khớp thì lệnh còn lại tự hủy — giúp bạn không cần dán mắt vào màn hình."
        ),
        "tags": ["Limit", "Market", "Stop-Loss", "Trailing Stop", "OCO", "Slippage"],
    },
    {
        "id": "seed-expectancy",
        "sourceId": "curated_core",
        "sourceName": "APEX 40 — Toán học của Trader Chuyên Nghiệp",
        "category": "Tài Liệu Nâng Cao",
        "language": "vi",
        "title": "Sự thật 40 năm kinh nghiệm: Tại sao không ai 'Đánh đâu thắng đó' — Bí mật Kỳ vọng Dương & R-Multiple",
        "url": "https://en.wikipedia.org/wiki/Kelly_criterion",
        "publishedAt": "2026-01-01T00:00:00Z",
        "scrapedAt": "2026-01-01T00:00:00Z",
        "summary": "Công thức Kỳ vọng Toán học E = (Win% × AvgWin) - (Loss% × AvgLoss), Quy tắc rủi ro 1-2% và lý do các huyền thoại Phố Wall kiếm hàng tỷ USD dù chỉ thắng 40-55% số lệnh.",
        "content": (
            "LỜI THÚ NHẬN THẲNG THẮN TỪ NGƯỜI 40 NĂM NGỒI SÀN:\n"
            "Nếu ai đó hứa với bạn một phương pháp 'đánh 100 lệnh thắng cả 100', hãy cầm ví chạy ngay lập tức. Ngay cả các quỹ định lượng đỉnh cao nhất lịch sử như Renaissance Technologies hay huyền thoại Paul Tudor Jones, Stanley Druckenmiller, Mark Minervini cũng có tỷ lệ thắng trung bình chỉ khoảng 45% đến 58%.\n\n"
            "VẬY HỌ LÀM GIÀU BẰNG CÁCH NÀO? BẰNG KỲ VỌNG DƯƠNG (POSITIVE EXPECTANCY):\n"
            "Công thức: E = (WinRate × AvgWin) - (LossRate × AvgLoss)\n"
            "Ví dụ: Bạn chỉ thắng 40% số lệnh, thua tới 60% số lệnh. Nhưng mỗi lần thua bạn cắt lỗ kỷ luật đúng 1R (-1% tài khoản), mỗi lần thắng bạn ăn trung bình 3R (+3% tài khoản).\n"
            "→ E = (0.40 × 3R) - (0.60 × 1R) = 1.2R - 0.6R = +0.6R mỗi lệnh!\n"
            "Sau 100 lệnh, tài khoản bạn tăng trung bình +60R (+60% vốn chưa tính lãi kép) DÙ BẠN SAI TỚI 60 LẦN!\n\n"
            "QUY TẮC SỐNG CÒN 1%–2%:\n"
            "Không bao giờ để một lệnh thua làm bốc hơi quá 1%–2% tổng vốn. Vì nếu bạn thua 50% tài khoản, bạn cần lãi +100% mới về bờ. Nếu bạn chỉ mất 1% mỗi lệnh, ngay cả chuỗi xui xẻo 10 lệnh thua liên tiếp cũng chỉ làm tài khoản giảm chưa tới 10% — bạn vẫn đủ tỉnh táo và vốn để gỡ lại."
        ),
        "tags": ["Expectancy", "Risk Management", "Kelly Criterion", "R-Multiple", "Psychology"],
    },
]


def _make_id(prefix: str, key: str) -> str:
    h = hashlib.md5(key.encode("utf-8")).hexdigest()[:12]
    return f"{prefix}-{h}"


def _clean_html(raw_html: str) -> str:
    if not raw_html:
        return ""
    soup = BeautifulSoup(raw_html, "html.parser")
    text = soup.get_text(" ", strip=True)
    return re.sub(r"\s+", " ", text).strip()


def _infer_tags(title: str, summary: str) -> List[str]:
    text = f"{title} {summary}".lower()
    mapping = [
        ("VN-Index", ["vn-index", "vnindex", "hose", "hnx", "chứng khoán", "cổ phiếu"]),
        ("Vĩ mô & Fed", ["fed", "lãi suất", "lạm phát", "tỷ giá", "gdp", "ngân hàng", "inflation", "rate"]),
        ("Crypto", ["bitcoin", "btc", "ethereum", "eth", "crypto", "blockchain", "defi"]),
        ("Phân tích Kỹ thuật", ["nến", "candlestick", "technical", "kỹ thuật", "rsi", "macd", "xu hướng", "dow"]),
        ("Phân tích Cơ bản", ["báo cáo tài chính", "lợi nhuận", "cơ bản", "fundamental", "value", "p/e", "eps", "cổ tức"]),
        ("Quản trị Rủi ro", ["rủi ro", "risk", "kelly", "sharpe", "portfolio", "stop", "margin"]),
        ("ETF & Phái sinh", ["etf", "tương lai", "futures", "options", "phái sinh", "short", "bán khống"]),
    ]
    tags = []
    for label, keywords in mapping:
        if any(k in text for k in keywords):
            tags.append(label)
    return tags[:4] or ["Kiến thức Chung"]


def load_knowledge_base() -> Dict[str, Any]:
    if not KB_FILE.exists():
        data = {
            "lastUpdated": datetime.now(timezone.utc).isoformat(),
            "totalScrapes": 0,
            "articles": SEED_ARTICLES,
        }
        save_knowledge_base(data)
        return data
    try:
        with open(KB_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        if not data.get("articles"):
            data["articles"] = SEED_ARTICLES
        return data
    except Exception:
        return {
            "lastUpdated": datetime.now(timezone.utc).isoformat(),
            "totalScrapes": 0,
            "articles": SEED_ARTICLES,
        }


def save_knowledge_base(data: Dict[str, Any]) -> None:
    with open(KB_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


async def _scrape_rss(client: httpx.AsyncClient, source: Dict[str, Any], max_items: int = 8) -> List[Dict[str, Any]]:
    resp = await client.get(source["url"], timeout=10.0)
    resp.raise_for_status()
    root = ET.fromstring(resp.content)
    items = root.findall(".//item")
    if not items:
        # Atom fallback
        items = root.findall(".//{http://www.w3.org/2005/Atom}entry")

    results: List[Dict[str, Any]] = []
    now_iso = datetime.now(timezone.utc).isoformat()
    for item in items[:max_items]:
        title_el = item.find("title")
        link_el = item.find("link")
        desc_el = item.find("description")
        pub_el = item.find("pubDate")

        title = (title_el.text or "").strip() if title_el is not None else ""
        link = (link_el.text or "").strip() if link_el is not None else ""
        if not link and link_el is not None:
            link = link_el.attrib.get("href", "")
        summary = _clean_html(desc_el.text or "") if desc_el is not None else ""
        pub = (pub_el.text or now_iso).strip() if pub_el is not None else now_iso

        if not title:
            continue
        results.append(
            {
                "id": _make_id(source["id"], link or title),
                "sourceId": source["id"],
                "sourceName": source["name"],
                "category": source["category"],
                "language": source["language"],
                "title": title,
                "url": link or source["url"],
                "publishedAt": pub,
                "scrapedAt": now_iso,
                "summary": summary[:360] if summary else "Bản tin tổng hợp tự động từ nguồn RSS tài chính.",
                "content": summary or title,
                "tags": _infer_tags(title, summary),
            }
        )
    return results


async def _scrape_wiki_topics(
    client: httpx.AsyncClient, source: Dict[str, Any], topics: List[str]
) -> List[Dict[str, Any]]:
    now_iso = datetime.now(timezone.utc).isoformat()
    results: List[Dict[str, Any]] = []
    params = {
        "action": "query",
        "prop": "extracts",
        "exintro": "1",
        "explaintext": "1",
        "redirects": "1",
        "titles": "|".join(topics),
        "format": "json",
    }
    resp = await client.get(source["url"], params=params, headers=WIKI_HEADERS, timeout=12.0)
    resp.raise_for_status()
    pages = resp.json().get("query", {}).get("pages", {})
    for page in pages.values():
        title = page.get("title")
        extract = (page.get("extract") or "").strip()
        if not title or not extract or len(extract) < 40:
            continue
        page_url = f"https://{source['language']}.wikipedia.org/wiki/{quote(title.replace(' ', '_'))}"
        results.append(
            {
                "id": _make_id(source["id"], title),
                "sourceId": source["id"],
                "sourceName": source["name"],
                "category": source["category"],
                "language": source["language"],
                "title": title,
                "url": page_url,
                "publishedAt": now_iso,
                "scrapedAt": now_iso,
                "summary": extract[:340] + ("..." if len(extract) > 340 else ""),
                "content": extract,
                "tags": _infer_tags(title, extract),
            }
        )
    return results


async def _scrape_sec_guides(client: httpx.AsyncClient, source: Dict[str, Any]) -> List[Dict[str, Any]]:
    now_iso = datetime.now(timezone.utc).isoformat()
    results: List[Dict[str, Any]] = []
    for label, url in SEC_GUIDE_URLS:
        try:
            resp = await client.get(url, timeout=10.0, follow_redirects=True)
            if resp.status_code != 200:
                continue
            soup = BeautifulSoup(resp.text, "html.parser")
            for tag in soup(["script", "style", "nav", "footer", "header", "aside"]):
                tag.decompose()
            main = soup.find("main") or soup.find("article") or soup.body
            paras = [p.get_text(" ", strip=True) for p in main.find_all(["p", "li", "h2", "h3"])] if main else []
            clean_paras = [p for p in paras if len(p) > 30][:14]
            content = "\n\n".join(clean_paras)
            if not content:
                continue
            results.append(
                {
                    "id": _make_id(source["id"], url),
                    "sourceId": source["id"],
                    "sourceName": source["name"],
                    "category": source["category"],
                    "language": "en",
                    "title": label,
                    "url": url,
                    "publishedAt": now_iso,
                    "scrapedAt": now_iso,
                    "summary": clean_paras[0][:320],
                    "content": content[:4000],
                    "tags": _infer_tags(label, content),
                }
            )
        except Exception:
            continue
    return results


async def scrape_custom_url(url: str, category: str = "Tài Liệu Tự Cào") -> Dict[str, Any]:
    if not url.startswith(("http://", "https://")):
        raise ValueError("URL phải bắt đầu bằng http:// hoặc https://")

    async with httpx.AsyncClient(headers=HEADERS, timeout=12.0, follow_redirects=True) as client:
        resp = await client.get(url)
        resp.raise_for_status()

    soup = BeautifulSoup(resp.text, "html.parser")
    title = (soup.title.string or url).strip() if soup.title and soup.title.string else url
    for tag in soup(["script", "style", "nav", "footer", "header", "aside", "noscript", "iframe", "form"]):
        tag.decompose()

    container = soup.find("article") or soup.find("main") or soup.body
    blocks = []
    if container:
        for el in container.find_all(["h1", "h2", "h3", "p", "li"]):
            txt = re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip()
            if len(txt) >= 25:
                prefix = "### " if el.name in ("h1", "h2", "h3") else ""
                blocks.append(f"{prefix}{txt}")

    content = "\n\n".join(blocks[:35])[:7000]
    if not content:
        raise ValueError("Không trích xuất được nội dung văn bản từ trang này.")

    summary = next((b for b in blocks if not b.startswith("### ")), blocks[0])[:340]
    now_iso = datetime.now(timezone.utc).isoformat()
    article = {
        "id": _make_id("custom", url),
        "sourceId": "custom_url",
        "sourceName": "URL Tự Cào (Custom Harvester)",
        "category": category,
        "language": "auto",
        "title": title[:180],
        "url": url,
        "publishedAt": now_iso,
        "scrapedAt": now_iso,
        "summary": summary,
        "content": content,
        "tags": _infer_tags(title, summary),
    }

    kb = load_knowledge_base()
    existing = {a["id"]: a for a in kb.get("articles", [])}
    existing[article["id"]] = article
    kb["articles"] = list(existing.values())
    kb["lastUpdated"] = now_iso
    save_knowledge_base(kb)
    await sync_articles_to_supabase([article])
    return article


async def run_scraper(source_ids: Optional[List[str]] = None) -> Dict[str, Any]:
    selected = [s for s in SOURCES if not source_ids or s["id"] in source_ids]
    report: List[Dict[str, Any]] = []
    new_articles: List[Dict[str, Any]] = []

    async with httpx.AsyncClient(headers=HEADERS, follow_redirects=True) as client:
        async def handle_source(src: Dict[str, Any]) -> None:
            try:
                if src["type"] == "rss":
                    items = await _scrape_rss(client, src, max_items=8)
                elif src["type"] == "wiki_vi":
                    items = await _scrape_wiki_topics(client, src, WIKI_VI_TOPICS)
                elif src["type"] == "wiki_en":
                    items = await _scrape_wiki_topics(client, src, WIKI_EN_TOPICS)
                elif src["type"] == "html_guides":
                    items = await _scrape_sec_guides(client, src)
                else:
                    items = []
                new_articles.extend(items)
                report.append({"sourceId": src["id"], "name": src["name"], "status": "ok", "fetched": len(items)})
            except Exception as exc:
                report.append({"sourceId": src["id"], "name": src["name"], "status": "error", "fetched": 0, "error": str(exc)})

        await asyncio.gather(*(handle_source(s) for s in selected))

    kb = load_knowledge_base()
    by_id: Dict[str, Dict[str, Any]] = {a["id"]: a for a in kb.get("articles", [])}
    added_count = 0
    for art in new_articles:
        if art["id"] not in by_id:
            added_count += 1
        by_id[art["id"]] = art

    # Keep curated seed articles + newest scraped articles sorted by scrapedAt
    all_articles = sorted(by_id.values(), key=lambda x: x.get("scrapedAt", ""), reverse=True)
    kb["articles"] = all_articles[:200]
    kb["lastUpdated"] = datetime.now(timezone.utc).isoformat()
    kb["totalScrapes"] = int(kb.get("totalScrapes", 0)) + 1
    save_knowledge_base(kb)
    sb_sync = await sync_articles_to_supabase(kb["articles"])

    return {
        "lastUpdated": kb["lastUpdated"],
        "totalArticles": len(kb["articles"]),
        "fetchedThisRun": len(new_articles),
        "newlyAdded": added_count,
        "supabaseSync": sb_sync,
        "report": report,
    }
