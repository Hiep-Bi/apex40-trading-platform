# APEX 40 — Học Viện Trading & Đầu Tư Toàn Diện (F0 → Chuyên Gia)

**🌐 Truy cập trực tiếp (Live Web App — Hỗ trợ Desktop & Mobile):** https://hiep-bi.github.io/apex40-trading-platform/

Nền tảng học tập, thực hành giao dịch giả lập (Paper Trading), quản trị rủi ro định lượng và tự động cào/tổng hợp dữ liệu tài chính từ Internet.

> **Tuyên ngôn thực chiến (40 năm kinh nghiệm):** Trên thị trường tài chính thực không tồn tại phương pháp "đánh đâu thắng đó 100%". Chuyên gia tạo ra tăng trưởng bền vững bằng **Kỳ vọng Toán học Dương (Positive Expectancy)**, **Quản trị Rủi ro 1%–2%** và **Kỷ luật Tâm lý**. Nền tảng chỉ phục vụ mục đích đào tạo & mô phỏng, không phải tư vấn đầu tư cá nhân.

## Các phân hệ chính

1. **Trung Tâm Chỉ Huy (Dashboard):** Lộ trình 6 cấp độ, tiến độ XP, chỉ số kỳ vọng Nhật ký và Checklist 6–10 điểm trước giờ giao dịch.
2. **Học Viện A–Z (6 Cấp Độ + Quiz):**
   - **Level 1:** Sự thật 40 năm, Kỳ vọng Dương, Bản đồ thị trường (Chứng khoán VN, Mỹ, ETF, Phái sinh, Crypto), Investing vs Trading.
   - **Level 2:** Luật chơi HOSE/HNX/UPCoM, chu kỳ T+2.5, KRX, toàn tập 9 loại lệnh (`LO`, `MP`, `ATO`, `ATC`, `MTL`, `MAK`, `MOK`, `Stop-Loss`, `Stop-Limit`, `Trailing Stop`, `OCO`), Sổ lệnh & Slippage.
   - **Level 3:** Đọc nến Nhật, Cấu trúc thị trường (HH/HL), Chu kỳ 4 giai đoạn Wyckoff & Volume, EMA/SMA/RSI/MACD/Bollinger/ATR & Đa khung thời gian.
   - **Level 4:** Đọc 3 Báo cáo tài chính & 5 Red Flags, Định giá `P/E`, `P/B`, `PEG`, `ROE`, `FCF`, CANSLIM & Đồng hồ chu kỳ Vĩ mô.
   - **Level 5:** Quy tắc 1%–2%, Position Sizing, Toán học Drawdown, Margin/Call Margin & Tâm lý chiến binh.
   - **Level 6:** Danh mục Core–Satellite, Trading Plan & Checklist 10 điểm trước khi bấm nút Mua.
3. **Sàn Giả Lập Pro (Paper Trading Simulator):**
   - Biểu đồ nến **TradingView Lightweight Charts** + Volume + EMA 20/50, SMA 100, Bollinger Bands, RSI(14), ATR(14).
   - Hỗ trợ đa thị trường: **FPT, VCB, HPG (HOSE), VN30F1M (Phái sinh), AAPL, NVDA, SPY (Mỹ), BTC/USDT, ETH/USDT (Crypto), Vàng (XAU/USD)**.
   - Lấy dữ liệu thực từ Binance & Yahoo Finance (tự động fallback sang dữ liệu mô phỏng khi offline).
   - Đầy đủ chế độ Replay (`Play/Pause/+1 Nến`), toàn bộ các loại lệnh (`MP`, `LO`, `ATO`, `ATC`, `MTL`, `MAK`, `MOK`, `STOP_LIMIT`), Stop-Loss, Take-Profit, Trailing Stop và xuất thẳng sang Nhật Ký Giao Dịch.
4. **Bộ Công Cụ Quản Trị Rủi Ro & Đầu Tư:**
   - Máy tính Position Sizing (tự động làm tròn lô 100 cổ phiếu sàn VN) & Giá thanh lý đòn bẩy.
   - Mô phỏng **Monte Carlo 100 Lệnh** (5 đường cong vốn ngẫu nhiên + Expectancy + Kelly Criterion).
   - Máy tính Lãi kép & Tích sản DCA.
   - Phân bổ danh mục Core–Satellite.
5. **Kho Dữ Liệu, Từ Điển & Bộ Máy Cào Internet (Python FastAPI Scraper):**
   - Cào tự động RSS & tài liệu từ: **VnExpress Kinh doanh, CafeF, CNBC Global Markets, Cointelegraph Crypto, Wikipedia Tài chính (VI & EN), SEC Investor.gov**.
   - **Custom URL Harvester:** Dán bất kỳ link bài viết/tài liệu công khai nào để trích xuất sạch nội dung và lưu vào kho kiến thức cục bộ (`backend/data/scraped_knowledge.json`).
   - Từ điển Trading A–Z (40+ thuật ngữ) & Bách khoa Mô hình Nến/Biểu đồ minh họa bằng SVG.
6. **Nhật Ký Giao Dịch (Trading Journal):** Tự tính `R-Multiple`, `Win Rate`, `Profit Factor`, biểu đồ tích lũy R và theo dõi lỗi tâm lý lặp lại.

## Cách khởi chạy nhanh

### Cách 1: Chạy 1-click trên Windows PowerShell
```powershell
.\start.ps1
```
Sau đó mở trình duyệt tại **http://localhost:5173**

### Cách 2: Chạy thủ công từng terminal
**Terminal 1 — Backend (Python FastAPI + Scraper):**
```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

**Terminal 2 — Frontend (React + Vite):**
```powershell
cd frontend
npm run dev
```

---

## Kết nối Supabase Database (Tùy chọn — Đồng bộ Cloud & Auth)

Ứng dụng chạy tốt ngay lập tức không cần DB (lưu trên `localStorage`). Để bật **Supabase Auth + Postgres Cloud Sync**:

1. Tạo một Project miễn phí tại [supabase.com](https://supabase.com).
2. Mở **SQL Editor** trên Supabase Dashboard, dán và chạy toàn bộ nội dung file [`supabase/migrations/20260101000000_init_apex40.sql`](supabase/migrations/20260101000000_init_apex40.sql) (đã bật sẵn **Row-Level Security (RLS)**, index chuẩn hiệu năng và cấp quyền Data API an toàn).
3. Tạo file `frontend/.env` (không commit lên Git):
   ```env
   VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
   ```
4. *(Tùy chọn)* Để Backend Python tự đồng bộ bài viết cào từ Internet vào bảng `public.knowledge_articles`, thêm `SUPABASE_URL` và `SUPABASE_SERVICE_ROLE_KEY` vào `backend/.env` (**tuyệt đối không đặt `service_role` ở frontend**).
5. Khởi động lại app và bấm nút **Supabase Cloud** ở góc trái dưới Sidebar để đăng ký / đăng nhập!

