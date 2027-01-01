export type NavTab =
  | 'dashboard'
  | 'academy'
  | 'simulator'
  | 'risk-tools'
  | 'knowledge'
  | 'journal';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  bullets?: string[];
  callout?: {
    type: 'mentor' | 'warning' | 'formula' | 'example';
    title: string;
    content: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Lesson {
  id: string;
  title: string;
  durationMin: number;
  xp: number;
  summary: string;
  keyTakeaways: string[];
  sections: LessonSection[];
}

export interface CourseLevel {
  id: string;
  levelNumber: number;
  badge: string;
  title: string;
  subtitle: string;
  color: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface GlossaryItem {
  term: string;
  viName: string;
  category:
    | 'Thị trường VN'
    | 'Lệnh giao dịch'
    | 'Phân tích Kỹ thuật'
    | 'Phân tích Cơ bản'
    | 'Quản trị Rủi ro'
    | 'Phái sinh & Crypto'
    | 'Vĩ mô & Tâm lý';
  definition: string;
  example: string;
  mentorTip: string;
}

export interface PatternItem {
  id: string;
  name: string;
  viName: string;
  category: 'Nến Đảo Chiều Tăng' | 'Nến Đảo Chiều Giảm' | 'Mô Hình Biểu Đồ' | 'Cấu Trúc Dòng Tiền';
  bias: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  reliability: 'Cao' | 'Trung bình - Cao' | 'Rất cao khi có Volume';
  svgType: string;
  description: string;
  entryRule: string;
  stopLossRule: string;
  takeProfitRule: string;
  trapWarning: string;
}

export interface MarketSymbol {
  symbol: string;
  display: string;
  name: string;
  market: 'VN_STOCK' | 'VN_DERIVATIVE' | 'US_STOCK' | 'CRYPTO' | 'COMMODITY';
  exchange: string;
  currency: string;
  lotSize: number;
  priceBandPct: number | null;
  settlement: string;
  basePrice: number;
  volatility: number;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type OrderSide = 'BUY' | 'SELL';
export type OrderType = 'MP' | 'LO' | 'ATO' | 'ATC' | 'MTL' | 'MAK' | 'MOK' | 'STOP_LIMIT';

export interface PaperPosition {
  id: string;
  symbol: string;
  display: string;
  currency: string;
  side: OrderSide;
  qty: number;
  entryPrice: number;
  leverage: number;
  stopLoss?: number;
  takeProfit?: number;
  trailingStopPct?: number;
  highestSinceEntry: number;
  lowestSinceEntry: number;
  openedAt: string;
  orderType: OrderType;
  marginUsed: number;
}

export interface PendingOrder {
  id: string;
  symbol: string;
  display: string;
  currency: string;
  side: OrderSide;
  orderType: OrderType;
  qty: number;
  limitPrice: number;
  stopLoss?: number;
  takeProfit?: number;
  trailingStopPct?: number;
  leverage: number;
  createdAt: string;
}

export interface ClosedTrade {
  id: string;
  symbol: string;
  display: string;
  currency: string;
  side: OrderSide;
  orderType: OrderType;
  qty: number;
  entryPrice: number;
  exitPrice: number;
  leverage: number;
  pnl: number;
  pnlPct: number;
  rMultiple?: number;
  exitReason: 'Manual' | 'Stop-Loss' | 'Take-Profit' | 'Trailing Stop';
  openedAt: string;
  closedAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  symbol: string;
  market: string;
  side: 'LONG' | 'SHORT';
  setup: string;
  entryPrice: number;
  stopLoss: number;
  exitPrice: number;
  riskAmount: number;
  pnl: number;
  rMultiple: number;
  emotion: 'Bình tĩnh & Kỷ luật' | 'FOMO (Sợ bỏ lỡ)' | 'Sợ hãi / Chốt non' | 'Trả thù (Revenge)' | 'Quá tự tin';
  mistakes: string[];
  lessonLearned: string;
}

export interface ScrapedArticle {
  id: string;
  sourceId: string;
  sourceName: string;
  category: string;
  language: string;
  title: string;
  url: string;
  publishedAt: string;
  scrapedAt: string;
  summary: string;
  content: string;
  tags: string[];
}

export interface ScraperSource {
  id: string;
  name: string;
  type: string;
  category: string;
  url: string;
  language: string;
  description: string;
}
