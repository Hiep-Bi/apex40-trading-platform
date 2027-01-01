import { CourseLevel } from '../types';

export const COURSE_LEVELS: CourseLevel[] = [
  {
    id: 'level-1',
    levelNumber: 1,
    badge: 'LEVEL 1 • F0 KHỞI ĐẦU',
    title: 'Sự Thật 40 Năm & Bản Đồ Thị Trường Tài Chính',
    subtitle: 'Xóa bỏ ảo tưởng làm giàu sau một đêm, nắm vững bản chất xác suất và cách vận hành toàn bộ các lớp tài sản.',
    color: 'emerald',
    lessons: [
      {
        id: 'l1-1',
        title: 'Sự thật sau 40 năm: Tại sao không ai "đánh đâu thắng đó" — Bí mật của Kỳ vọng Dương',
        durationMin: 12,
        xp: 120,
        summary: 'Bài học đầu tiên và đắt giá nhất của mọi huyền thoại Phố Wall: thay vì đi tìm chén thánh 100% winrate, chuyên gia xây dựng lợi thế thống kê (Edge) và kiểm soát lỗ nhỏ.',
        keyTakeaways: [
          'Không tồn tại bất kỳ hệ thống, AI hay chuyên gia nào thắng 100% số lệnh trên thị trường thực.',
          'Các huyền thoại như Paul Tudor Jones, Mark Minervini hay Stanley Druckenmiller chỉ thắng khoảng 45%–58% số lệnh nhưng vẫn kiếm hàng tỷ USD.',
          'Chìa khóa thật sự là Kỳ vọng Dương: E = (WinRate × AvgWin) - (LossRate × AvgLoss) > 0.',
          'Thị trường là trò chơi của Xác suất + Quản trị Rủi ro + Kỷ luật, không phải trò chơi đoán đúng tương lai.',
        ],
        sections: [
          {
            heading: '1. Lời chào từ người 40 năm ngồi sàn',
            body: 'Tôi đã đi qua cú sụp đổ Black Monday 1987, bong bóng Dot-com 2000, khủng hoảng tài chính 2008, đại dịch 2020, siêu chu kỳ Crypto và những cơn sóng điên rồ của VN-Index 2007–2022. Điều đầu tiên tôi phải nói thật với bạn — như một người thầy có tâm — là: KHÔNG AI TRÊN TRÁI ĐẤT NÀY "ĐÁNH ĐÂU THẮNG ĐÓ" 100% CẢ.',
            callout: {
              type: 'mentor',
              title: 'Lời khuyên xương máu của Mentor 40 năm',
              content: 'Nếu ai đó khoe với bạn phương pháp "bao ăn 100%", "đánh lệnh nào thắng lệnh đó", hãy đóng ví và rời đi ngay. Người kiếm tiền bền vững nhất thị trường không phải người đoán đúng nhiều nhất, mà là người KIẾM ĐƯỢC RẤT NHIỀU KHI ĐÚNG VÀ MẤT RẤT ÍT KHI SAI.',
            },
          },
          {
            heading: '2. Toán học của chiến thắng bền vững (Positive Expectancy)',
            body: 'Hãy tưởng tượng bạn tung một đồng xu công bằng (50% ngửa, 50% sấp). Nếu mỗi lần ra Ngửa bạn thắng 3 triệu, còn mỗi lần ra Sấp bạn chỉ mất 1 triệu — bạn có cần đoán đúng từng lần tung không? KHÔNG! Bạn chỉ cần tung đủ 100 lần và không bao giờ đặt cược toàn bộ gia sản vào một lần tung duy nhất.',
            callout: {
              type: 'formula',
              title: 'Công thức Kỳ Vọng Toán Học (Expectancy)',
              content: 'E = (Win% × Lãi trung bình) - (Loss% × Lỗ trung bình)\nVí dụ thực tế: WinRate = 40%, Lãi TB = +3R, Lỗ TB = -1R\n→ E = (0.40 × 3) - (0.60 × 1) = +0.60R mỗi lệnh!\nSau 100 lệnh dù bạn SAI TỚI 60 LẦN, tài khoản vẫn tăng +60R!',
            },
          },
          {
            heading: '3. Ba trụ cột biến F0 thành Chuyên gia',
            body: 'Mọi hệ thống giao dịch thành công trên thế giới đều đứng trên 3 chân kiềng. Thiếu 1 chân, tài khoản sớm muộn sẽ sụp đổ:',
            bullets: [
              'Phương pháp có Lợi thế (Method / Edge — 20%): Phân tích kỹ thuật, cơ bản, vĩ mô để tìm điểm vào có xác suất nghiêng về phía bạn.',
              'Quản trị Vốn & Rủi ro (Money Management — 40%): Quyết định mua bao nhiêu cổ phiếu, cắt lỗ ở đâu để không bao giờ bị loại khỏi cuộc chơi.',
              'Tâm lý & Kỷ luật (Psychology — 40%): Khả năng tuân thủ kế hoạch lạnh lùng ngay cả khi thị trường hoảng loạn hay hưng phấn tột độ.',
            ],
          },
        ],
      },
      {
        id: 'l1-2',
        title: 'Bản đồ toàn bộ các Thị trường Tài chính: Chứng khoán VN, Mỹ, ETF, Phái sinh & Crypto',
        durationMin: 15,
        xp: 140,
        summary: 'Hiểu rõ bản chất, mức độ rủi ro, giờ giao dịch, đòn bẩy và đặc thù pháp lý của từng thị trường trước khi bỏ 1 đồng vốn nào.',
        keyTakeaways: [
          'Cổ phiếu là quyền sở hữu một phần doanh nghiệp thật, tạo ra giá trị tăng trưởng theo lợi nhuận và cổ tức.',
          'Chứng khoán VN có biên độ trần/sàn (±7% đến ±15%) và T+2.5; Chứng khoán Mỹ không có biên độ trần/sàn và thanh toán T+1.',
          'ETF chỉ số (S&P 500, VN30, VNDIAMOND) là nền móng an toàn nhất cho người mới tích sản dài hạn.',
          'Phái sinh (VN30F) và Crypto Futures là thị trường tổng bằng 0 (Zero-sum) có đòn bẩy — tuyệt đối không dành cho người chưa vững quản trị rủi ro.',
        ],
        sections: [
          {
            heading: '1. So sánh trực quan các thị trường chính',
            body: 'Mỗi thị trường có một "tính cách" và luật chơi riêng. Đừng mang thói quen đánh Crypto 24/7 áp vào chứng khoán Việt Nam, và ngược lại:',
            table: {
              headers: ['Thị trường', 'Giờ giao dịch', 'Biên độ / Thanh toán', 'Bán khống / Đòn bẩy', 'Phù hợp với'],
              rows: [
                ['Chứng khoán VN (HOSE/HNX/UPCoM)', '09:00–11:30 & 13:00–14:45 (T2–T6)', '±7% / ±10% / ±15% • T+2.5', 'Chưa bán khống cơ sở • Margin 1:1', 'F0 đến Chuyên gia (Đầu tư & Swing)'],
                ['Phái sinh VN (VN30F)', '08:45–11:30 & 13:00–14:45 (T2–T6)', '±7% • T+0', 'Long & Short 2 chiều • ~5x–6x', 'Trader có kinh nghiệm (>1 năm)'],
                ['Chứng khoán Mỹ & ETF (NYSE/NASDAQ)', '20:30–03:00 giờ VN (mùa hè) / 21:30–04:00', 'Không biên độ • T+1', 'Có Short & Options • Margin 2x–4x', 'Đầu tư tăng trưởng toàn cầu & ETF'],
                ['Crypto (Spot & Futures)', '24/7/365 không nghỉ', 'Không biên độ • T+0 tức thì', 'Spot 1x • Futures 2x–100x (rủi ro cực cao)', 'Spot cho dài hạn; Futures chỉ Pro'],
                ['Vàng & Hàng hóa (XAU/USD)', '23h/ngày (T2–T6)', 'Không biên độ • T+0', 'Long/Short • Đòn bẩy cao', 'Phòng thủ vĩ mô & Swing theo Fed'],
              ],
            },
          },
          {
            heading: '2. Phân biệt Cổ phiếu Bluechip, Midcap và Penny',
            body: 'Trong chứng khoán (cả VN và Mỹ), không phải cổ phiếu nào cũng giống nhau:',
            bullets: [
              'Bluechip (Vốn hóa lớn — VD: VCB, FPT, HPG; AAPL, MSFT): Doanh nghiệp đầu ngành, tài chính vững, thanh khoản cao, tăng chậm hơn nhưng bền vững và ít bị thao túng.',
              'Midcap (Vốn hóa vừa): Dư địa tăng trưởng mạnh khi hưởng lợi vĩ mô hoặc ngành nghề bùng nổ, biến động vừa phải — "mỏ vàng" của dân Swing Trading.',
              'Penny (Vốn hóa nhỏ / Cổ phiếu trà đá): Giá rẻ dưới mệnh giá, thanh khoản mỏng, rất dễ bị đội lái thổi giá rồi úp bô trắng bên mua. F0 tuyệt đối tránh xa!',
            ],
            callout: {
              type: 'warning',
              title: 'Cảnh báo pháp lý & An toàn cho người mới tại Việt Nam',
              content: 'Chỉ giao dịch qua các Công ty Chứng khoán được Ủy ban Chứng khoán Nhà nước (UBCKNN) cấp phép (SSI, VNDirect, VPS, TCBS, Vietcap, HSC...) hoặc các định chế uy tín minh bạch. Tránh xa mọi sàn "bao lãi 1%/ngày", "chuyên gia đọc lệnh Zalo/Telegram" — 100% là lừa đảo!',
            },
          },
        ],
      },
      {
        id: 'l1-3',
        title: 'Đầu tư (Investing) vs Giao dịch (Trading): Chọn đúng vũ khí cho bản thân',
        durationMin: 10,
        xp: 120,
        summary: 'Sai lầm lớn nhất của F0 là mua cổ phiếu với lý do lướt sóng T+, nhưng khi lỗ lại tự trấn an mình là "nhà đầu tư dài hạn".',
        keyTakeaways: [
          'Đầu tư (Investing) tập trung vào GIÁ TRỊ nội tại doanh nghiệp và sức mạnh lãi kép qua nhiều năm.',
          'Giao dịch (Trading) tập trung vào GIÁ CẢ, cung cầu, xu hướng và xác suất trong ngắn – trung hạn.',
          'Không bao giờ biến một lệnh Trading thua lỗ thành một khoản Đầu tư dài hạn bất đắc dĩ.',
          'Chiến lược thông minh nhất cho người bận rộn là 70–80% Đầu tư lõi (ETF/Bluechip) + 20–30% Trading chủ động.',
        ],
        sections: [
          {
            heading: '1. Bốn phong cách phổ biến trên thị trường',
            body: 'Hãy nhìn vào quỹ thời gian hàng ngày và tính cách chịu áp lực của bạn để chọn đúng khung thời gian:',
            table: {
              headers: ['Phong cách', 'Thời gian giữ lệnh', 'Khung biểu đồ chính', 'Thời gian bám bảng', 'Độ khó cho F0'],
              rows: [
                ['Scalping (Lướt siêu ngắn)', 'Vài giây – vài phút', '1m – 5m', '4–8 tiếng/ngày toàn thời gian', 'Rất khó (Spread & tâm lý cực gắt)'],
                ['Day Trading (Trong ngày)', 'Vài chục phút – hết phiên', '5m – 15m – 1H', '2–5 tiếng/ngày', 'Khó (cần kỷ luật thép)'],
                ['Swing Trading (Theo sóng)', 'Vài ngày – vài tuần', '4H – 1D – 1W', '30–60 phút mỗi tối', 'Phù hợp nhất cho người đi làm!'],
                ['Position / Investing (Dài hạn)', 'Nhiều tháng – nhiều năm', '1W – 1M + Báo cáo TC', '2–4 tiếng mỗi tháng', 'An toàn & bền vững nhất cho F0'],
              ],
            },
          },
          {
            heading: '2. Câu chuyện biến "Lướt sóng" thành "Cổ đông chiến lược bất đắc dĩ"',
            body: 'Hàng triệu F0 bước vào thị trường năm 2021–2022 mua cổ phiếu bất động sản/đầu cơ vì nghe tin đồn ăn nhanh 20%. Khi cổ phiếu giảm -10%, họ tiếc không cắt. Giảm -30%, họ nói "thôi để đầu tư dài hạn". Giảm -80%, họ xóa app. Đây là sai lầm chí mạng: Đầu tư phải chọn doanh nghiệp xuất sắc NGAY TỪ ĐẦU, còn Trading phải cắt lỗ NGAY KHI SAI KỊCH BẢN.',
            callout: {
              type: 'mentor',
              title: 'Lộ trình khuyến nghị cho người mới bắt đầu',
              content: 'Bắt đầu bằng Swing Trading khung Ngày (1D) kết hợp Đầu tư tích sản ETF/Bluechip. Khung 1D giúp loại bỏ nhiễu thị trường, không ảnh hưởng công việc chính và cho bạn đủ thời gian suy nghĩ sáng suốt trước khi đặt lệnh.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'Một hệ thống giao dịch có tỷ lệ thắng 40% (thua 60%), mỗi lần thắng lãi trung bình +3R, mỗi lần thua cắt lỗ đúng -1R. Kỳ vọng toán học (Expectancy) của hệ thống này là bao nhiêu?',
        options: [
          '-0.20R (Thua lỗ về dài hạn vì Winrate < 50%)',
          '+0.60R mỗi lệnh (Có lãi bền vững về dài hạn)',
          '0R (Hòa vốn)',
          '+1.20R mỗi lệnh',
        ],
        correctIndex: 1,
        explanation: 'E = (0.40 × 3R) - (0.60 × 1R) = 1.2R - 0.6R = +0.60R/lệnh. Chuyên gia kiếm tiền nhờ Kỳ vọng dương, không cần thắng trên 50% số lệnh!',
      },
      {
        id: 'q1-2',
        question: 'Biên độ dao động giá trong ngày của 3 sàn HOSE, HNX và UPCoM (chứng khoán cơ sở Việt Nam) lần lượt là:',
        options: [
          '±5%, ±7%, ±10%',
          '±7%, ±10%, ±15%',
          '±10%, ±15%, ±20%',
          'Không giới hạn biên độ như Mỹ',
        ],
        correctIndex: 1,
        explanation: 'Quy định chuẩn của chứng khoán Việt Nam: HOSE ±7%, HNX ±10% và UPCoM ±15% so với giá tham chiếu.',
      },
      {
        id: 'q1-3',
        question: 'Sai lầm tâm lý phổ biến nhất của F0 khi giao dịch ngắn hạn là gì?',
        options: [
          'Đặt sẵn Stop-Loss trước khi bấm mua',
          'Ghi chép nhật ký giao dịch cuối tuần',
          'Mua để lướt sóng nhưng khi lỗ nặng lại giữ lì và tự nhận là "đầu tư dài hạn"',
          'Chỉ rủi ro 1% vốn cho mỗi lệnh',
        ],
        correctIndex: 2,
        explanation: 'Trộn lẫn giữa Trading và Investing khiến một lệnh lướt sóng sai kỹ thuật biến thành khoản lỗ khổng lồ bào mòn tài khoản.',
      },
    ],
  },
  {
    id: 'level-2',
    levelNumber: 2,
    badge: 'LEVEL 2 • THỰC CHIẾN SÀN & LỆNH',
    title: 'Cơ Chế Khớp Lệnh & Làm Chủ Toàn Bộ Các Loại Lệnh',
    subtitle: 'Hiểu từng nút bấm trên bảng điện: LO, MP, ATO, ATC, MTL, MAK, MOK, Stop-Loss, Trailing Stop, OCO và Sổ lệnh.',
    color: 'sky',
    lessons: [
      {
        id: 'l2-1',
        title: 'Luật chơi Chứng khoán Việt Nam: Bảng giá, Khung giờ, T+2.5 & Hệ thống KRX',
        durationMin: 14,
        xp: 150,
        summary: 'Đọc bảng giá điện tử như đọc bản đồ chiến trường: hiểu màu sắc trần/sàn, 3 bước giá chào mua/bán, khung giờ vàng và bẫy T+2.5.',
        keyTakeaways: [
          'Màu sắc trên bảng giá VN: Tím (Trần), Xanh lá (Tăng), Vàng (Tham chiếu), Đỏ (Giảm), Xanh lơ (Sàn).',
          'Nguyên tắc khớp lệnh bất di bất dịch: ƯU TIÊN GIÁ TRƯỚC → ƯU TIÊN THỜI GIAN SAU.',
          'Khung giờ HOSE: 09:00–09:15 (ATO), 09:15–11:30 & 13:00–14:30 (Liên tục), 14:30–14:45 (ATC).',
          'Chu kỳ T+2.5: Cổ phiếu mua ngày T sẽ về tài khoản chiều ngày T+2 (sau ~13:00) để có thể bán ngay.',
        ],
        sections: [
          {
            heading: '1. Lịch trình một phiên giao dịch chuẩn tại Việt Nam',
            body: 'Mỗi khung giờ trên sàn mang một dòng tiền và ý nghĩa tâm lý hoàn toàn khác nhau:',
            table: {
              headers: ['Khung giờ', 'Sàn HOSE', 'Sàn HNX', 'Sàn UPCoM', 'Đặc điểm tâm lý'],
              rows: [
                ['09:00 – 09:15', 'Khớp định kỳ Mở cửa (ATO + LO)', 'Khớp liên tục (LO, MTL, MAK, MOK)', 'Khớp liên tục (LO)', 'Phản ứng tin tức qua đêm — thường rất nhiễu!'],
                ['09:15 – 11:30', 'Khớp liên tục (LO, MP/MTL)', 'Khớp liên tục', 'Khớp liên tục (LO)', 'Xác lập xu hướng buổi sáng, dòng tiền nội vào cuộc.'],
                ['11:30 – 13:00', 'Nghỉ trưa', 'Nghỉ trưa', 'Nghỉ trưa', 'Thời gian rà soát tin tức và bình tĩnh lại.'],
                ['13:00 – 14:30', 'Khớp liên tục (LO, MP/MTL)', 'Khớp liên tục', 'Khớp liên tục (LO)', 'Giờ hàng T+2.5 về tài khoản — biến động mạnh từ 13:30–14:25!'],
                ['14:30 – 14:45', 'Khớp định kỳ Đóng cửa (ATC + LO)', 'Khớp định kỳ Đóng cửa (ATC + LO)', 'Khớp liên tục (LO)', 'Tổ chức & quỹ ETF chốt NAV, xác định giá đóng cửa nến Ngày.'],
                ['14:45 – 15:00', 'Chỉ Giao dịch Thỏa thuận', 'Khớp sau giờ PLO (tại giá đóng cửa)', 'Khớp liên tục (LO)', 'Giao dịch nốt ở mức giá đóng cửa trên HNX.'],
              ],
            },
          },
          {
            heading: '2. Bí mật khung giờ 14:00 – 14:45 (Giờ của Dòng Tiền Thông Minh)',
            body: 'Người mới thường nóng vội đặt lệnh ngay lúc 9:05 sáng khi thị trường vừa mở cửa và đầy cảm xúc. Ngược lại, các trader kỳ cựu thường quan sát buổi sáng để xem cung cầu, và chỉ quyết định giải ngân vào khung 14:00–14:25 chiều khi cấu trúc cây nến Ngày (1D) gần như đã hình thành rõ ràng và áp lực hàng T+2.5 chiều về đã được hấp thụ hết!',
            callout: {
              type: 'example',
              title: 'Ví dụ về độ trễ T+2.5',
              content: 'Bạn mua 1.000 cổ phiếu FPT vào Thứ Hai (ngày T). Sáng Thứ Ba và sáng Thứ Tư cổ phiếu vẫn đang trên đường về — bạn KHÔNG thể bán. Đến khoảng 13:00 chiều Thứ Tư (T+2.5), 1.000 cp FPT sẽ nổi lên trong danh mục khả dụng và bạn có thể bán ngay trong phiên chiều Thứ Tư.',
            },
          },
        ],
      },
      {
        id: 'l2-2',
        title: 'Toàn tập Các Loại Lệnh: LO, MP, ATO, ATC, MTL, MAK, MOK, Stop-Loss, Trailing Stop & OCO',
        durationMin: 18,
        xp: 180,
        summary: 'Đặt sai loại lệnh có thể khiến bạn mua đắt hơn 3% hoặc không khớp cắt lỗ lúc thị trường sập. Đây là cẩm nang chi tiết từng loại lệnh.',
        keyTakeaways: [
          'LO (Limit Order): Vũ khí chính — kiểm soát chính xác mức giá khớp, tránh trượt giá.',
          'MP / Market Order: Khớp ngay bằng mọi giá tốt nhất đang có — chỉ dùng khi cần thoát gấp hoặc thanh khoản siêu lớn.',
          'ATO / ATC: Ưu tiên khớp trước LO trong phiên mở/đóng cửa — cẩn thận bị kéo giá ở mã thanh khoản thấp.',
          'Stop-Loss (Stop Market) bảo vệ chắc chắn hơn Stop-Limit khi thị trường nhảy Gap giảm mạnh.',
          'Trailing Stop và OCO giúp tự động hóa việc khóa lợi nhuận và cắt lỗ mà không bị cảm xúc chi phối.',
        ],
        sections: [
          {
            heading: '1. Bảng tra cứu nhanh 9 loại lệnh cốt lõi',
            body: 'Hãy thuộc lòng cơ chế của từng lệnh này — bạn sẽ trực tiếp thực hành tất cả chúng ngay trong phân hệ Sàn Giả Lập (Paper Trading) của platform:',
            table: {
              headers: ['Loại lệnh', 'Tên đầy đủ', 'Cơ chế hoạt động', 'Khi nào nên dùng?'],
              rows: [
                ['LO', 'Limit Order (Giới hạn)', 'Khớp ở giá chỉ định hoặc tốt hơn (mua thấp hơn, bán cao hơn).', 'Dùng cho 80% lệnh vào vị thế & chốt lời mục tiêu.'],
                ['MP / Market', 'Market Price (Thị trường)', 'Khớp ngay với mức giá đối ứng tốt nhất hiện có trên sổ lệnh.', 'Cắt lỗ khẩn cấp hoặc vào nhanh trên mã siêu thanh khoản (BTC, SPY, VN30).'],
                ['ATO / ATC', 'At The Open / Close', 'Không ghi giá, ưu tiên khớp trước LO lúc 9:00–9:15 / 14:30–14:45.', 'Quỹ cơ cấu danh mục hoặc cần mua/bán bằng được tại giá mở/đóng cửa.'],
                ['MTL', 'Market To Limit', 'Khớp ngay phần có sẵn, phần dư tự chuyển thành lệnh LO gần nhất.', 'Chuẩn lệnh thị trường trên HNX và hệ thống KRX.'],
                ['MAK / MOK', 'Match & Kill / Match or Kill', 'MAK: khớp 1 phần rồi hủy dư. MOK: không khớp hết 100% thì hủy toàn bộ.', 'Tổ chức đi lệnh lớn không muốn lộ lệnh chờ trên bảng giá.'],
                ['Stop-Loss', 'Stop Market', 'Giá chạm điểm kích hoạt (Trigger) → lập tức tung lệnh Market thoát vị thế.', 'BẮT BUỘC đặt cho mọi lệnh Trading để chặn lỗ tuyệt đối.'],
                ['Stop-Limit', 'Stop + Limit', 'Chạm Trigger → đặt lệnh Limit. Có thể KHÔNG khớp nếu giá rơi nhảy Gap!', 'Khi muốn mua Breakout trong vùng giá tối đa cho phép.'],
                ['Trailing Stop', 'Dừng lỗ trượt', 'Điểm SL tự động bám theo đỉnh giá mới cách X% (hoặc X điểm).', 'Gồng lời theo siêu sóng tăng mà vẫn khóa chặt lợi nhuận.'],
                ['OCO', 'One-Cancels-the-Other', 'Đặt đồng thời TP (Limit) + SL (Stop); 1 lệnh khớp thì lệnh kia tự hủy.', 'Tự động hóa trọn gói sau khi đã vào lệnh.'],
              ],
            },
          },
          {
            heading: '2. Bẫy chết người giữa Stop Market và Stop-Limit',
            body: 'Rất nhiều người mới nghĩ đặt Stop-Limit an toàn hơn vì "không sợ bị bán rẻ". Nhưng hãy tưởng tượng bạn mua cổ phiếu ở 100$, đặt Stop = 95$, Limit = 94.8$. Đêm đó công ty ra tin bê bối, sáng hôm sau mở cửa nhảy Gap thẳng xuống 88$. Lúc này Stop 95$ kích hoạt, hệ thống treo lệnh bán Limit ở 94.8$ nhưng giá thị trường đang là 88$ → LỆNH BẠN KHÔNG KHỚP! Giá tiếp tục rơi về 60$ và bạn mất 40% tài khoản! Vì vậy, với lệnh Cắt lỗ bảo vệ sinh mạng tài khoản, hãy ưu tiên Stop Market (hoặc đặt khoảng trượt Limit đủ rộng).',
            callout: {
              type: 'warning',
              title: 'Quy tắc đặt lệnh của Chuyên gia',
              content: 'Vào lệnh bằng LIMIT (kiên nhẫn chờ giá đẹp) — Cắt lỗ bằng STOP MARKET (thoát ngay không mặc cả khi kịch bản đã sai).',
            },
          },
        ],
      },
      {
        id: 'l2-3',
        title: 'Đọc Sổ Lệnh (Order Book), Bid/Ask, Spread & Cách tránh Trượt Giá (Slippage)',
        durationMin: 11,
        xp: 130,
        summary: 'Hiểu chuyện gì thật sự diễn ra phía sau mỗi cú click chuột: ai là Maker, ai là Taker, và vì sao khối lượng chờ mua ảo (Spoofing) hay đánh lừa F0.',
        keyTakeaways: [
          'Giá khớp lệnh cuối cùng luôn nằm giữa Best Bid (giá mua cao nhất) và Best Ask (giá bán thấp nhất).',
          'Maker (người đặt lệnh LO chờ khớp) cung cấp thanh khoản và trả phí thấp hơn; Taker (lệnh MP ăn thẳng) lấy thanh khoản và chịu cả phí lẫn Spread.',
          'Đừng quá tin vào "tường kê mua" khổng lồ trên sổ lệnh — cá mập có thể hủy lệnh kê trong 1 giây trước khi giá chạm tới.',
        ],
        sections: [
          {
            heading: '1. Cơ chế Sổ lệnh (Order Book)',
            body: 'Sổ lệnh là danh sách tất cả các lệnh LO đang xếp hàng chờ khớp. Bên Mua (Bid) xếp từ giá cao nhất xuống thấp; Bên Bán (Ask) xếp từ giá thấp nhất lên cao. Giá chỉ tăng khi phe Mua chấp nhận tung lệnh Market (hoặc LO giá cao hơn) "ăn sạch" toàn bộ khối lượng đang chặn bán ở các bước giá Ask!',
            callout: {
              type: 'example',
              title: 'Hiểu về Slippage (Trượt giá) trên sổ lệnh mỏng',
              content: 'Giả sử Ask 1 đang bán 500 cp giá 50.000đ, Ask 2 bán 500 cp giá 50.500đ, Ask 3 bán 2.000 cp giá 51.500đ. Nếu bạn đặt lệnh Market (MP) mua 2.000 cp: bạn sẽ khớp 500 cp ở 50.000đ, 500 cp ở 50.500đ và 1.000 cp tận 51.500đ → Giá trung bình bị đội lên 50.875đ (+1.75% lỗ ngay lúc mới bấm nút)!',
            },
          },
          {
            heading: '2. Chi phí giao dịch & Thuế (Đừng coi thường "vết cắt nhỏ")',
            body: 'Người giao dịch quá nhiều (Overtrading) thường chết vì phí giao dịch trước khi chết vì phân tích sai:',
            bullets: [
              'Chứng khoán VN: Phí giao dịch khoảng 0.10%–0.15% mỗi chiều + Thuế TNCN 0.1% khi bán. Tổng vòng quay mua-bán ~0.35%–0.40%.',
              'Crypto: Phí Spot ~0.1%/chiều (có thể giảm bằng BNB/Maker), Futures Maker ~0.02% / Taker ~0.05% + Funding Rate 3 lần/ngày.',
              'Nếu bạn lướt sóng mỗi ngày 2 vòng quay trong 1 năm (~500 vòng), riêng tiền phí đã ăn mòn 15%–40% vốn của bạn!',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'Bạn mua cổ phiếu trên sàn HOSE vào sáng Thứ Ba (ngày T). Theo chu kỳ thanh toán T+2.5, thời điểm sớm nhất bạn có thể bán số cổ phiếu này là khi nào?',
        options: [
          'Chiều Thứ Ba (cùng ngày)',
          'Sáng Thứ Tư (T+1)',
          'Chiều Thứ Năm (sau ~13:00 ngày T+2)',
          'Sáng Thứ Sáu (T+3)',
        ],
        correctIndex: 2,
        explanation: 'Thứ Ba là T → Thứ Tư là T+1 → Chiều Thứ Năm (sau ~13:00) là T+2.5, cổ phiếu về tài khoản và bán được ngay.',
      },
      {
        id: 'q2-2',
        question: 'Tại sao lệnh Stop-Limit có thể nguy hiểm khi dùng làm lệnh cắt lỗ (Stop-Loss)?',
        options: [
          'Vì phí giao dịch cao gấp 10 lần',
          'Vì nếu giá rơi tạo Gap xuyên qua mức Limit, lệnh có thể KHÔNG ĐƯỢC KHỚP khiến bạn gồng lỗ sâu',
          'Vì sàn không hỗ trợ đặt Stop-Limit cho cổ phiếu',
          'Vì Stop-Limit luôn khớp ở giá trần',
        ],
        correctIndex: 1,
        explanation: 'Khi thị trường nhảy Gap xuống thấp hơn mức giá Limit bạn đặt, lệnh bán Limit sẽ treo lơ lửng không khớp được.',
      },
      {
        id: 'q2-3',
        question: 'Lệnh nào trên sàn HNX yêu cầu phải khớp toàn bộ 100% khối lượng ngay lập tức, nếu không sẽ tự động hủy toàn bộ lệnh?',
        options: ['LO', 'MTL', 'MAK', 'MOK'],
        correctIndex: 3,
        explanation: 'MOK (Match Or Kill): khớp toàn bộ hoặc hủy toàn bộ ngay lập tức.',
      },
    ],
  },
  {
    id: 'level-3',
    levelNumber: 3,
    badge: 'LEVEL 3 • PHÂN TÍCH KỸ THUẬT',
    title: 'Đọc Biểu Đồ Nến, Cấu Trúc Thị Trường, Volume & Chỉ Báo Thực Chiến',
    subtitle: 'Nhìn xuyên qua từng cây nến để đọc tâm lý phe Mua – Bán, lần theo dấu chân tổ chức (Wyckoff) và kết hợp đa khung thời gian.',
    color: 'indigo',
    lessons: [
      {
        id: 'l3-1',
        title: 'Giải phẫu Nến Nhật, Cấu trúc Xu hướng (HH/HL) & Vùng Hỗ Trợ – Kháng Cự',
        durationMin: 16,
        xp: 170,
        summary: 'Mọi cây nến kể một câu chuyện chiến tranh giữa phe Bò (Mua) và phe Gấu (Bán). Học cách xác định xu hướng chuẩn xác mà không cần 10 chỉ báo rối mắt.',
        keyTakeaways: [
          'Mỗi cây nến gồm 4 thông số: Open, High, Low, Close. Thân nến thể hiện sức mạnh áp đảo; Râu nến (Wick) thể hiện sự từ chối giá.',
          'Xu hướng Tăng (Uptrend) = Đỉnh sau cao hơn (HH) + Đáy sau cao hơn (HL). Xu hướng Giảm (Downtrend) = LH + LL.',
          'Hỗ trợ & Kháng cự là VÙNG GIÁ (Supply/Demand Zone), không phải 1 đường thẳng tuyệt đối.',
          'Nguyên tắc Đảo Vai (Role Reversal): Kháng cự bị phá vỡ mạnh sẽ biến thành Hỗ trợ mới cực kỳ tin cậy.',
        ],
        sections: [
          {
            heading: '1. Ba nguyên tắc vàng đọc cấu trúc thị trường',
            body: 'Trước khi bật bất kỳ chỉ báo nào, hãy nhìn biểu đồ trơn (Naked Chart) và trả lời 3 câu hỏi:',
            bullets: [
              'Thị trường đang ở đâu? Uptrend (HH/HL), Downtrend (LH/LL) hay Đi ngang (Range/Sideway)?',
              'Vùng Hỗ trợ (Cầu mạnh) và Kháng cự (Cung mạnh) gần nhất nằm ở đâu?',
              'Động lượng hiện tại: Các nến tăng đang dài hơn với thân đặc, hay đang thu nhỏ kèm râu trên dài cảnh báo kiệt sức?',
            ],
            callout: {
              type: 'mentor',
              title: 'Quy tắc "Thuận Xu Hướng" (Trend is Your Friend)',
              content: 'Trong 40 năm giao dịch, 85% lợi nhuận lớn nhất của tôi đến từ việc MUA khi giá điều chỉnh về vùng Hỗ trợ/EMA trong một Uptrend rõ ràng. Đừng cố làm anh hùng bắt đáy khi tàu đang lao dốc!',
            },
          },
          {
            heading: '2. Phân tích Đa Khung Thời Gian (Top-Down Analysis)',
            body: 'Một lệnh đẹp trên khung 15 phút nhưng lại đâm đầu thẳng vào Kháng cự khung Tuần sẽ thất bại 80% thời gian. Hãy luôn tuân thủ quy tắc bội số 4–6 lần:',
            table: {
              headers: ['Vai trò khung', 'Cho Swing Trader (Khuyến nghị)', 'Cho Day Trader', 'Mục đích'],
              rows: [
                ['Khung Lớn (Trend)', 'Khung Tuần (1W)', 'Khung 4H / 1D', 'Xác định xu hướng chủ đạo & vùng Cung/Cầu lớn.'],
                ['Khung Chính (Setup)', 'Khung Ngày (1D)', 'Khung 1H', 'Tìm mô hình tích lũy, điểm hồi về Hỗ trợ/EMA.'],
                ['Khung Nhỏ (Timing)', 'Khung 1H / 4H', 'Khung 5m / 15m', 'Tinh chỉnh điểm vào lệnh tối ưu để Stop-Loss thật ngắn.'],
              ],
            },
          },
        ],
      },
      {
        id: 'l3-2',
        title: 'Khối lượng (Volume) & Chu kỳ 4 Giai đoạn Wyckoff (Dấu chân Cá Mập)',
        durationMin: 16,
        xp: 180,
        summary: 'Tổ chức lớn quản lý hàng nghìn tỷ đồng không thể mua hết trong 1 ngày. Họ để lại dấu chân không thể xóa nhòa qua Chu kỳ Wyckoff và Khối lượng.',
        keyTakeaways: [
          '4 giai đoạn bất biến của mọi tài sản: (1) Tích lũy → (2) Đẩy giá (Markup) → (3) Phân phối → (4) Đè giá (Markdown).',
          'Chỉ nên nắm giữ cổ phiếu trong Giai đoạn 2 (Đẩy giá) — nơi đường SMA 50 nằm trên SMA 150/200 và dốc lên.',
          'Breakout thật cần Volume > 1.5× trung bình 20 phiên; nhịp điều chỉnh lành mạnh cần Volume cạn kiệt (giảm dần).',
          'Cảnh giác "Churning" (Volume khổng lồ nhưng giá không tăng được nữa) tại đỉnh — đó là tổ chức đang xả hàng vào đầu F0!',
        ],
        sections: [
          {
            heading: '1. Chu kỳ 4 giai đoạn của Richard Wyckoff & Stan Weinstein',
            body: 'Bất kể đó là cổ phiếu FPT, NVIDIA hay Bitcoin, giá luôn luân chuyển qua 4 mùa này:',
            bullets: [
              'Giai đoạn 1 — Tích lũy (Accumulation): Sau đợt giảm dài, tin tức vẫn xấu, chán nản bao trùm. Giá đi ngang trong biên độ hẹp, tổ chức âm thầm gom hàng. Thường kết thúc bằng cú rũ bỏ cuối (Spring) trước khi bùng nổ.',
              'Giai đoạn 2 — Đẩy giá (Markup / Uptrend): Giá vượt nền tích lũy với Volume lớn, tạo liên tiếp đỉnh sau cao hơn đỉnh trước. Đây là giai đoạn KIẾM TIỀN DỄ NHẤT — mọi nhịp điều chỉnh cạn cung là cơ hội gia tăng.',
              'Giai đoạn 3 — Phân phối (Distribution): Tin tốt tràn ngập mặt báo, lợi nhuận đạt đỉnh, F0 đổ xô mở tài khoản. Giá dao động lỏng lẻo với Volume cực lớn nhưng không tăng nổi nữa — tổ chức trao hàng lại cho đám đông.',
              'Giai đoạn 4 — Đè giá (Markdown / Downtrend): Thủng hỗ trợ lớn, giá rơi tự do xen kẽ những cú hồi kỹ thuật yếu ớt (Bull Trap). Người sống sót ở Giai đoạn 4 bằng cách CẦM TIỀN MẶT (hoặc Short) sẽ giàu nhất chu kỳ sau.',
            ],
          },
          {
            heading: '2. Ma trận Giá × Khối lượng (VSA căn bản)',
            body: 'Đọc sự đồng thuận hay bất thường giữa Nỗ lực (Volume) và Kết quả (Biên độ thân nến):',
            table: {
              headers: ['Hành động Giá', 'Khối lượng (Volume)', 'Ý nghĩa dòng tiền', 'Hành động gợi ý'],
              rows: [
                ['Tăng mạnh, đóng cửa gần đỉnh', 'Tăng vọt (> 1.5x TB)', 'Đồng thuận tăng — Dòng tiền lớn nhập cuộc thật', 'Theo xu hướng / Mua Breakout hoặc chờ Retest'],
                ['Tăng nhưng thân nhỏ / râu trên dài', 'Cực lớn bất thường', 'Bất thường! Lực cung tổ chức đang xả mạnh (Upthrust)', 'Chốt lời / Không mua đuổi'],
                ['Giảm điều chỉnh nhẹ về hỗ trợ', 'Cạn kiệt (< 0.6x TB)', 'Không có lực bán tháo — Chỉ là chốt lời nhỏ lẻ', 'Sẵn sàng canh điểm mua tiếp diễn xu hướng'],
                ['Thủng hỗ trợ mạnh, nến đỏ đặc', 'Bùng nổ cực lớn', 'Bán tháo hoảng loạn / Tổ chức thoát hàng', 'Cắt lỗ dứt khoát — Không bắt dao rơi'],
              ],
            },
          },
        ],
      },
      {
        id: 'l3-3',
        title: 'Bộ Chỉ Báo Thực Chiến Tinh Gọn: EMA, RSI Phân Kỳ, MACD, Bollinger & ATR',
        durationMin: 15,
        xp: 160,
        summary: 'Đừng biến màn hình thành bãi rác của 15 chỉ báo mâu thuẫn nhau. Một chuyên gia chỉ cần 1 chỉ báo Xu hướng, 1 Động lượng và 1 Biến động.',
        keyTakeaways: [
          'Chỉ dùng tối đa 2–3 chỉ báo thuộc các nhóm khác nhau (Xu hướng + Động lượng + Khối lượng/Biến động).',
          'EMA 20 (ngắn hạn), EMA 50 (trung hạn), SMA 200 (ranh giới Bò/Gấu dài hạn của quỹ đầu tư).',
          'RSI mạnh nhất ở tín hiệu Phân kỳ (Divergence) và vùng hỗ trợ động lượng 40–50 trong uptrend.',
          'Bollinger Bands thắt cổ chai (Squeeze) báo hiệu chuẩn bị có cơn bão biến động lớn; ATR giúp đặt Stop-Loss khoa học.',
        ],
        sections: [
          {
            heading: '1. Hệ thống 3 đường Trung bình động của Quỹ Đầu Tư',
            body: 'Hầu hết các thuật toán và quỹ hưu trí toàn cầu đều theo dõi 3 mốc này:',
            bullets: [
              'EMA 20: Đường dẫn đường cho cổ phiếu siêu mạnh. Khi giá tăng nóng cách quá xa EMA 20 (>15–20%), xác suất kéo ngược về trung bình rất cao.',
              'EMA 50: "Xương sống" của một nhịp sóng trung hạn. Nhiều tổ chức tự động giải ngân khi cổ phiếu tăng trưởng điều chỉnh về chạm EMA 50 với Volume thấp.',
              'SMA 200: Lằn ranh sinh tử giữa thị trường Tăng (Bull) và Giảm (Bear). Paul Tudor Jones từng nói: "Mọi thứ tốt đẹp nhất đời tôi đều xảy ra khi giá nằm trên đường trung bình 200 ngày."',
            ],
          },
          {
            heading: '2. Đặt Stop-Loss bằng ATR (Tránh bị quét râu oan uổng)',
            body: 'Mỗi cổ phiếu có độ rung lắc khác nhau: VCB mỗi ngày dao động 1.2%, còn NVDA hay BTC dao động 4–5%. Nếu bạn áp chung một mức Stop-Loss 3% cho cả hai, lệnh BTC sẽ bị quét cắt lỗ liên tục chỉ vì nhiễu bình thường! Hãy dùng ATR(14): đặt Stop-Loss cách điểm vào (hoặc dưới hỗ trợ) ít nhất 1.5 × ATR để cho lệnh "không gian thở", sau đó giảm khối lượng mua lại để tổng rủi ro vẫn đúng 1% vốn!',
            callout: {
              type: 'formula',
              title: 'Công thức Chandelier Stop dựa trên ATR',
              content: 'Stop-Loss (Long) = Giá vào (hoặc Đáy hỗ trợ) - 1.5 × ATR(14)\nTrailing Stop theo sóng = Đỉnh cao nhất từ lúc mua - 2.5 × ATR(14)',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'Trong chu kỳ 4 giai đoạn Wyckoff / Stan Weinstein, nhà giao dịch theo xu hướng nên tập trung giải ngân mua vào ở giai đoạn nào?',
        options: [
          'Giai đoạn 4 (Đè giá) để mua thật rẻ',
          'Giai đoạn 3 (Phân phối) khi tin tốt tràn ngập báo chí',
          'Chuyển giao từ cuối Giai đoạn 1 (Tích lũy) sang Giai đoạn 2 (Đẩy giá)',
          'Giai đoạn nào cũng như nhau',
        ],
        correctIndex: 2,
        explanation: 'Cuối Tích lũy sang đầu Giai đoạn 2 (Markup) là điểm có R:R tốt nhất và dòng tiền tổ chức bắt đầu đẩy giá mạnh.',
      },
      {
        id: 'q3-2',
        question: 'Giá tạo đỉnh mới cao hơn đỉnh cũ, nhưng chỉ báo RSI lại tạo đỉnh mới thấp hơn đỉnh cũ tại vùng kháng cự. Đây là tín hiệu gì?',
        options: [
          'Tín hiệu mua đuổi ngay lập tức',
          'Phân kỳ âm (Bearish Divergence) — cảnh báo động lượng tăng đang suy yếu',
          'Lệnh ATO bị lỗi',
          'Không có ý nghĩa gì',
        ],
        correctIndex: 1,
        explanation: 'Phân kỳ âm giữa Giá và RSI cảnh báo lực đẩy đang yếu dần dù giá rướn đỉnh mới — dấu hiệu cần siết chặt Stop-Loss hoặc chốt lời từng phần.',
      },
      {
        id: 'q3-3',
        question: 'Tại sao chuyên gia dùng chỉ báo ATR(14) để hỗ trợ đặt Stop-Loss?',
        options: [
          'Vì ATR dự đoán chính xác ngày mai giá tăng hay giảm',
          'Vì ATR đo độ biến động tự nhiên của từng tài sản giúp tránh đặt SL quá sát bị nhiễu quét',
          'Vì ATR tính ra chỉ số P/E của doanh nghiệp',
          'Vì ATR giúp miễn phí giao dịch',
        ],
        correctIndex: 1,
        explanation: 'ATR đo biên độ dao động trung bình giúp điều chỉnh khoảng cách cắt lỗ phù hợp với độ "nhiễu" của từng cổ phiếu/crypto.',
      },
    ],
  },
  {
    id: 'level-4',
    levelNumber: 4,
    badge: 'LEVEL 4 • CƠ BẢN & VĨ MÔ',
    title: 'Đọc Báo Cáo Tài Chính, Định Giá Doanh Nghiệp & Chu Kỳ Vĩ Mô',
    subtitle: 'Tránh xa doanh nghiệp "vẽ lợi nhuận", săn tìm siêu cổ phiếu tăng trưởng thật và đi thuận dòng chảy chính sách tiền tệ.',
    color: 'amber',
    lessons: [
      {
        id: 'l4-1',
        title: 'Đọc 3 Báo cáo Tài chính trong 15 phút & 5 Dấu hiệu Cảnh báo Đỏ (Red Flags)',
        durationMin: 17,
        xp: 180,
        summary: 'Bạn không cần là kế toán trưởng để lọc sạch 80% doanh nghiệp rác trên sàn — chỉ cần nắm vững 3 bảng báo cáo và 5 bẫy kế toán kinh điển.',
        keyTakeaways: [
          'Báo cáo Kết quả Kinh doanh (Income Statement): Xem Doanh thu, Biên lợi nhuận gộp và Lợi nhuận sau thuế có tăng trưởng đồng pha không.',
          'Bảng Cân đối Kế toán (Balance Sheet): Kiểm tra Tiền mặt, Nợ vay ngắn/dài hạn, Hàng tồn kho và Phải thu khách hàng.',
          'Báo cáo Lưu chuyển Tiền tệ (Cash Flow): So sánh Dòng tiền kinh doanh (OCF) với Lợi nhuận ròng — OCF phải dương và xấp xỉ lợi nhuận!',
          'Cảnh giác cao độ khi Doanh nghiệp báo lãi to nhưng Phải thu phình to bất thường và Dòng tiền kinh doanh âm liên tục.',
        ],
        sections: [
          {
            heading: '1. Bộ lọc 5 Dấu hiệu Cảnh báo Đỏ (Red Flags) cứu bạn khỏi cổ phiếu rác',
            body: 'Trong 40 năm qua, hầu hết các vụ sụp đổ từ Enron, Wirecard đến các cổ phiếu đầu cơ sụp sàn tại Việt Nam đều lộ rõ ít nhất 2 trong 5 dấu hiệu sau:',
            bullets: [
              'Red Flag 1 — Lợi nhuận giấy: Lợi nhuận ròng tăng mạnh nhiều năm nhưng Dòng tiền từ hoạt động kinh doanh (OCF) liên tục âm.',
              'Red Flag 2 — Phải thu & Tồn kho tăng nhanh hơn Doanh thu: Doanh nghiệp có thể đang "bán hàng ảo" cho công ty sân sau để ghi nhận doanh thu khống.',
              'Red Flag 3 — Nợ vay ngập đầu: Tỷ lệ Nợ vay / Vốn chủ sở hữu quá cao (> 1.5–2x ở ngành không phải ngân hàng) và hệ số thanh toán lãi vay yếu — chỉ cần lãi suất tăng là vỡ nợ.',
              'Red Flag 4 — Pha loãng cổ phiếu liên tục: Phát hành thêm giấy bán cho cổ đông năm này qua năm khác để hút tiền mà không bao giờ chia cổ tức tiền mặt.',
              'Red Flag 5 — Lãnh đạo thất tín / Kiểm toán ngoại trừ: Ban lãnh đạo liên tục bán chui cổ phiếu hoặc báo cáo tài chính có ý kiến ngoại trừ từ đơn vị kiểm toán Big 4.',
            ],
            callout: {
              type: 'mentor',
              title: 'Nguyên tắc kiểm tra nhanh của Warren Buffett',
              content: 'Tôi chỉ mất 5 phút để loại một doanh nghiệp: nhìn vào Biên lợi nhuận gộp (>20% thường có lợi thế cạnh tranh), ROE bền vững >15%, Nợ vay ròng thấp, và Dòng tiền tự do (FCF) dương đều đặn.',
            },
          },
        ],
      },
      {
        id: 'l4-2',
        title: 'Định giá Cổ phiếu Thực chiến (P/E, P/B, PEG, ROE) & Hệ thống CANSLIM',
        durationMin: 16,
        xp: 180,
        summary: 'Biết khi nào một cổ phiếu P/E = 25 là RẺ còn một cổ phiếu P/E = 5 lại là ĐẮT, và công thức săn siêu cổ phiếu tăng trưởng CANSLIM.',
        keyTakeaways: [
          'Dùng P/E & PEG cho doanh nghiệp tăng trưởng/tiêu dùng; dùng P/B kết hợp ROE cho Ngân hàng & Chứng khoán; dùng EV/EBITDA & chu kỳ hàng hóa cho Thép, Dầu khí.',
          'Bẫy P/E cổ phiếu chu kỳ: Doanh nghiệp thép/vận tải biển có P/E rất THẤP (3–5x) chính lúc Lợi nhuận đạt ĐỈNH chu kỳ — đó là lúc BÁN, không phải mua!',
          'PEG = (P/E) / (Tốc độ tăng trưởng EPS %). PEG < 1 thường là tăng trưởng giá rẻ.',
          'CANSLIM (William O’Neil) kết hợp Cơ bản mạnh (EPS tăng >25%/quý, sản phẩm mới, tổ chức gom) + Kỹ thuật chuẩn (mô hình Cốc Tay Cầm / Nền giá chặt).',
        ],
        sections: [
          {
            heading: '1. Chọn đúng thước đo cho từng nhóm ngành',
            body: 'Mỗi ngành kinh tế có cấu trúc vốn khác nhau, dùng sai chỉ số định giá sẽ dẫn đến quyết định ngược:',
            table: {
              headers: ['Nhóm ngành', 'Chỉ số định giá chính', 'Yếu tố then chốt cần theo dõi'],
              rows: [
                ['Ngân hàng / Chứng khoán', 'P/B kết hợp ROE', 'Tăng trưởng tín dụng, NIM, Tỷ lệ nợ xấu (NPL) & Bao phủ nợ xấu (LLR).'],
                ['Công nghệ / Bán lẻ / Tiêu dùng', 'P/E, PEG, EV/FCF', 'Tốc độ tăng trưởng doanh thu/EPS, mở rộng thị phần, biên lợi nhuận.'],
                ['Bất động sản', 'RNAV (Giá trị tài sản ròng), P/B', 'Quỹ đất sạch pháp lý, Người mua trả tiền trước, Nợ trái phiếu đáo hạn.'],
                ['Thép / Phân bón / Vận tải biển (Chu kỳ)', 'P/B, EV/EBITDA, Giá hàng hóa', 'Mua khi P/E CAO/lỗ ở đáy chu kỳ hàng hóa; Bán khi P/E THẤP ở đỉnh lợi nhuận!'],
              ],
            },
          },
          {
            heading: '2. Công thức săn Siêu Cổ Phiếu CANSLIM (Kết hợp Cơ bản + Kỹ thuật)',
            body: 'Huyền thoại William O’Neil đã nghiên cứu mọi cổ phiếu tăng 500%–5.000% tại Mỹ suốt 100 năm và rút ra 7 chữ cái vàng:',
            bullets: [
              'C (Current Quarterly EPS): Lợi nhuận quý gần nhất tăng tốc mạnh (≥ 25% so với cùng kỳ).',
              'A (Annual Earnings): Tăng trưởng lợi nhuận bền vững 3 năm liên tiếp + ROE ≥ 17%.',
              'N (New): Sản phẩm mới, nhà máy mới, ban lãnh đạo mới hoặc giá vượt đỉnh lịch sử mới.',
              'S (Supply & Demand): Cổ phiếu cô đặc, bứt phá nền giá kèm khối lượng bùng nổ.',
              'L (Leader): Luôn mua cổ phiếu DẪN ĐẦU ngành (RS mạnh nhất), không mua cổ phiếu chạy sau "vì thấy rẻ hơn".',
              'I (Institutional Sponsorship): Có quỹ đầu tư lớn, định chế chất lượng gia tăng sở hữu.',
              'M (Market Direction): 3 trong 4 cổ phiếu đi theo hướng thị trường chung (VN-Index / S&P 500). Chỉ giải ngân mạnh khi thị trường xác nhận Uptrend!',
            ],
          },
        ],
      },
      {
        id: 'l4-3',
        title: 'Vĩ mô & Đồng hồ Chu kỳ Kinh tế: Lãi suất, Lạm phát, Tỷ giá & Luân chuyển Ngành',
        durationMin: 14,
        xp: 160,
        summary: 'Tại sao cổ phiếu tốt vẫn giảm 40% khi Ngân hàng Trung ương thắt chặt tiền tệ? Hiểu dòng chảy tiền tệ toàn cầu để đi trước đám đông 6 tháng.',
        keyTakeaways: [
          'Lãi suất là trọng lực của tài sản: Lãi suất giảm → định giá cổ phiếu & tài sản rủi ro mở rộng; Lãi suất tăng → định giá bị nén lại.',
          'Theo dõi 4 biến số vĩ mô cốt lõi: Lãi suất Fed & NHNN (SBV), Lạm phát (CPI), Tỷ giá (DXY / USD-VND) và Thanh khoản hệ thống.',
          'Thị trường chứng khoán luôn đi trước nền kinh tế thực từ 6 đến 9 tháng — khi tin kinh tế xấu nhất ra cũng thường là lúc đáy chứng khoán đã hình thành.',
        ],
        sections: [
          {
            heading: '1. Đồng hồ Luân chuyển Ngành theo Chu kỳ Kinh tế',
            body: 'Dòng tiền tổ chức luôn xoay vòng qua các nhóm ngành theo 4 pha của nền kinh tế:',
            table: {
              headers: ['Pha Chu kỳ', 'Bối cảnh Lãi suất & Lạm phát', 'Nhóm ngành thường dẫn sóng'],
              rows: [
                ['1. Phục hồi sớm (Early Recovery)', 'Lãi suất chạm đáy, tín dụng bắt đầu nới lỏng', 'Chứng khoán, Ngân hàng, Bất động sản, Bán lẻ không thiết yếu, Công nghệ'],
                ['2. Tăng trưởng mạnh (Expansion)', 'Kinh tế bùng nổ, lợi nhuận doanh nghiệp đạt đỉnh', 'Công nghiệp, Sản xuất, Xây dựng, Xuất khẩu, Vận tải'],
                ['3. Tăng trưởng nóng / Cuối chu kỳ', 'Lạm phát leo thang, NHNN/Fed bắt đầu tăng lãi suất', 'Năng lượng (Dầu khí), Hàng hóa cơ bản, Vàng, Hàng tiêu dùng thiết yếu'],
                ['4. Suy thoái / Thắt chặt (Recession)', 'Lãi suất cao, tăng trưởng chậm lại, thanh khoản rút', 'Tiền mặt (Cash), Trái phiếu chính phủ, Y tế, Điện nước (Tiện ích phòng thủ)'],
              ],
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'Dấu hiệu nào sau đây là Cảnh báo Đỏ (Red Flag) nghiêm trọng nhất khi đọc báo cáo tài chính?',
        options: [
          'Doanh nghiệp duy trì ROE > 20% và trả cổ tức tiền mặt đều đặn',
          'Doanh nghiệp báo lãi kế toán tăng vọt nhưng Dòng tiền kinh doanh (OCF) âm nhiều năm và Phải thu phình to bất thường',
          'Doanh nghiệp có tỷ lệ Nợ vay / Vốn chủ sở hữu bằng 0.2',
          'Doanh nghiệp mở thêm nhà máy mới từ tiền mặt tự có',
        ],
        correctIndex: 1,
        explanation: 'Lợi nhuận kế toán có thể bị làm đẹp trên giấy, nhưng Dòng tiền kinh doanh âm kéo dài kèm Phải thu phình to là dấu hiệu kinh điển của doanh thu ảo hoặc kẹt vốn nghiêm trọng.',
      },
      {
        id: 'q4-2',
        question: 'Với cổ phiếu ngành chu kỳ (như Thép, Vận tải biển), hiện tượng P/E đột ngột xuống rất thấp (3x–4x) thường báo hiệu điều gì?',
        options: [
          'Cổ phiếu đang siêu rẻ, nên All-in ngay lập tức',
          'Lợi nhuận doanh nghiệp có thể đang ở ĐỈNH chu kỳ (Bẫy giá trị - Value Trap), cần cực kỳ thận trọng',
          'Doanh nghiệp sắp bị hủy niêm yết',
          'Cổ phiếu chuẩn bị chia tách',
        ],
        correctIndex: 1,
        explanation: 'Với nhóm chu kỳ, khi giá hàng hóa đạt đỉnh, EPS tạm thời phình cực lớn làm mẫu số tăng vọt → P/E trông rất thấp đúng ngay vùng đỉnh chu kỳ!',
      },
    ],
  },
  {
    id: 'level-5',
    levelNumber: 5,
    badge: 'LEVEL 5 • QUẢN TRỊ RỦI RO & TÂM LÝ',
    title: 'Quản Trị Vốn Bất Bại, Position Sizing & Thép Hóa Tâm Lý Trader',
    subtitle: 'Đây là chương quan trọng nhất toàn bộ khóa học: làm sao để dù gặp chuỗi thua vẫn sống sót và bứt phá mạnh mẽ.',
    color: 'rose',
    lessons: [
      {
        id: 'l5-1',
        title: 'Quy tắc 1%–2%, Công thức Position Sizing & Sự tàn khốc của Toán học Drawdown',
        durationMin: 15,
        xp: 200,
        summary: 'Học cách tính chính xác từng cổ phiếu cần mua để không bao giờ mất ngủ vì thị trường. Hiểu vì sao bảo vệ vốn là luật số 1.',
        keyTakeaways: [
          'Luật số 1 của Warren Buffett: Đừng để mất tiền. Luật số 2: Đừng quên luật số 1.',
          'Bất đối xứng của thua lỗ: Mất 10% cần lãi +11.1% để hòa; mất 50% cần lãi +100%; mất 80% cần lãi +400%!',
          'Quy tắc Vàng: Chỉ rủi ro tối đa 1% (người mới) đến 2% (kinh nghiệm) tổng vốn cho MỖI lệnh.',
          'Công thức Position Sizing: Khối lượng = (Vốn × % Rủi ro) / |Giá vào - Giá Stop-Loss|.',
        ],
        sections: [
          {
            heading: '1. Bảng Bất Đối Xứng Của Thua Lỗ (In lên tường bàn làm việc của bạn!)',
            body: 'Mỗi lần bạn tặc lưỡi "thôi không cắt lỗ, chờ nó hồi", hãy nhìn vào bảng toán học lạnh lùng này:',
            table: {
              headers: ['Mức thua lỗ (Drawdown)', 'Mức lãi cần đạt để HÒA VỐN', 'Đánh giá mức độ nguy hiểm'],
              rows: [
                ['-5%', '+5.3%', 'Rất nhẹ — Dễ dàng phục hồi trong 1–2 lệnh tốt'],
                ['-10%', '+11.1%', 'Trong tầm kiểm soát — Chuyên gia chấp nhận được'],
                ['-20%', '+25.0%', 'Cảnh báo vàng — Cần giảm ngay khối lượng lệnh đi một nửa!'],
                ['-50%', '+100.0%', 'Nguy kịch — Phải nhân đôi tài khoản mới về điểm xuất phát'],
                ['-80%', '+400.0%', 'Gần như tử vong tài chính — Mất nhiều năm để gỡ'],
              ],
            },
          },
          {
            heading: '2. Ví dụ tính Position Sizing từng đồng (Chứng khoán VN & Crypto)',
            body: 'Đừng bao giờ mua theo cảm tính kiểu "mã này mua đại 20 triệu". Hãy tính từ MỨC RỦI RO ngược ra khối lượng:',
            callout: {
              type: 'formula',
              title: 'Ví dụ thực chiến trên mã FPT (Vốn 200.000.000đ, Rủi ro tối đa 1% = 2.000.000đ)',
              content: '• Điểm mua (Entry): 130.000đ\n• Điểm cắt lỗ kỹ thuật (Stop-Loss): 122.000đ (rủi ro 8.000đ/cổ phiếu)\n• Khối lượng tối đa = 2.000.000đ / 8.000đ = 250 cổ phiếu\n• Làm tròn theo lô chẵn 100 của sàn HOSE → MUA ĐÚNG 200 CỔ PHIẾU (26 triệu đồng).\n→ Nếu FPT sập chạm 122.000đ, bạn chỉ mất 1.600.000đ (0.8% vốn) — hoàn toàn bình thản tìm cơ hội khác!',
            },
          },
        ],
      },
      {
        id: 'l5-2',
        title: 'Margin, Đòn Bẩy & Cái Chết Êm Ái Mang Tên "Call Margin / Thanh Lý"',
        durationMin: 12,
        xp: 160,
        summary: 'Đòn bẩy biến một trader giỏi thành triệu phú nhanh hơn — và biến một người mới thành con nợ nhanh gấp 10 lần.',
        keyTakeaways: [
          'Đòn bẩy không làm tăng xác suất thắng, nó chỉ phóng đại cả lợi nhuận lẫn tốc độ cháy tài khoản.',
          'Margin chứng khoán Việt Nam chịu lãi vay ~10%–14%/năm cộng áp lực Call Margin/Force Sell đúng ngay đáy hoảng loạn.',
          'Crypto Futures 20x: Giá chỉ cần đi ngược ~4.5% là mất trắng 100% ký quỹ!',
          'Luật bất thành văn: Chỉ cân nhắc dùng đòn bẩy nhẹ (≤ 1.5x–2x) sau khi đã có ít nhất 12 tháng giao dịch tiền mặt (1x) có lãi ổn định.',
        ],
        sections: [
          {
            heading: '1. Hiệu ứng Domino của Call Margin trên thị trường thật',
            body: 'Trong các đợt sập mạnh của VN-Index (2018, 2022) hay Crypto (2021, 2022), giá giảm sâu không chỉ vì tin xấu mà vì lệnh bán giải chấp (Force Sell) tự động của các công ty chứng khoán/sàn giao dịch. Người dùng Margin cao bị ép bán sạch cổ phiếu tốt ĐÚNG NGAY ĐÁY với giá rẻ mạt, còn người cầm tiền mặt (không vay nợ) lại ung dung mua gom.',
            callout: {
              type: 'warning',
              title: 'Cấm kỵ tuyệt đối cho F0',
              content: 'KHÔNG BAO GIỜ vay tiền ngân hàng, quẹt thẻ tín dụng, cầm cố nhà cửa hay dùng tiền sinh hoạt/quỹ khẩn cấp để Trading. Áp lực tiền phải trả nợ sẽ phá hủy hoàn toàn khả năng ra quyết định khách quan của bạn.',
            },
          },
        ],
      },
      {
        id: 'l5-3',
        title: 'Tâm Lý Chiến Binh: Hóa giải FOMO, Revenge Trading & Sức mạnh của Nhật Ký Giao Dịch',
        durationMin: 14,
        xp: 180,
        summary: 'Kẻ thù lớn nhất trên biểu đồ không phải cá mập hay nhà cái — mà là chính bộ não đầy bản năng tiến hóa của chúng ta.',
        keyTakeaways: [
          '4 con quỷ tâm lý giết chết tài khoản: FOMO (Sợ bỏ lỡ), Sợ hãi (Chốt lời quá non), Hy vọng hão (Gồng lỗ không cắt), và Trả thù (Nhồi lệnh gấp đôi sau khi thua).',
          'Circuit Breaker (Cầu dao tâm lý): Thua tối đa 2% trong ngày hoặc 6% trong tháng → BẮT BUỘC đóng máy nghỉ giao dịch để làm nguội cái đầu.',
          'Nhật ký giao dịch (Trading Journal) là tấm gương phản chiếu sự thật: 90% lỗi mất tiền lặp đi lặp lại ở đúng 2–3 thói quen xấu.',
        ],
        sections: [
          {
            heading: '1. Quy tắc "Cầu Dao Tự Ngắt" của Các Quỹ Giao Dịch (Prop Firms)',
            body: 'Tại các quỹ giao dịch chuyên nghiệp Phố Wall, ngay cả trader kiếm triệu đô cũng bị hệ thống phần mềm tự động khóa quyền đặt lệnh nếu vi phạm hạn mức lỗ ngày. Hãy tự cài cầu dao cho chính mình:',
            bullets: [
              'Thua 2 lệnh liên tiếp trong cùng 1 ngày → Nghỉ hết ngày hôm đó.',
              'Tổng lỗ trong tuần chạm -4% vốn → Dừng giao dịch đến hết tuần, chỉ ngồi đọc lại Nhật ký.',
              'Tổng lỗ trong tháng chạm -8% vốn → Giảm khối lượng rủi ro mỗi lệnh từ 1% xuống 0.5% cho đến khi hồi lại đỉnh vốn.',
              'Sau một chuỗi thắng lớn (+10%–15%): Cảnh giác Hội chứng Quá Tự Tin (Euphoria) — tuyệt đối không tăng size gấp đôi đúng đỉnh cảm xúc!',
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q5-1',
        question: 'Nếu tài khoản của bạn bị thua lỗ -50% (từ 100 triệu xuống 50 triệu), bạn cần mức lợi nhuận bao nhiêu phần trăm trên số vốn còn lại để về hòa vốn?',
        options: ['+50%', '+75%', '+100%', '+200%'],
        correctIndex: 2,
        explanation: 'Từ 50 triệu muốn quay lại 100 triệu cần kiếm thêm 50 triệu, tương đương +100% lợi nhuận! Đó là lý do cắt lỗ nhỏ là sinh tử.',
      },
      {
        id: 'q5-2',
        question: 'Bạn có vốn 100 triệu VNĐ, quy tắc rủi ro 1% (= 1 triệu/lệnh). Bạn muốn mua cổ phiếu giá 25.000đ và đặt Stop-Loss ở 23.000đ (rủi ro 2.000đ/cp). Bạn được phép mua tối đa bao nhiêu cổ phiếu?',
        options: [
          '4.000 cổ phiếu (hết 100 triệu)',
          '2.000 cổ phiếu',
          '500 cổ phiếu',
          '100 cổ phiếu',
        ],
        correctIndex: 2,
        explanation: 'Khối lượng = 1.000.000đ / (25.000 - 23.000) = 500 cổ phiếu (chẵn lô 100 của sàn VN). Nếu chạm SL bạn chỉ lỗ đúng 1 triệu = 1% vốn.',
      },
    ],
  },
  {
    id: 'level-6',
    levelNumber: 6,
    badge: 'LEVEL 6 • CHUYÊN GIA & HỆ THỐNG',
    title: 'Xây Dựng Danh Mục Chuyên Nghiệp, Trading Plan & Lộ Trình 365 Ngày',
    subtitle: 'Ghép nối toàn bộ kiến thức thành một cỗ máy đầu tư – giao dịch nhất quán, có quy trình kiểm chứng và kỷ luật sắt.',
    color: 'violet',
    lessons: [
      {
        id: 'l6-1',
        title: 'Chiến lược Danh mục Core – Satellite (Tích sản Bền vững + Giao dịch Chủ động)',
        durationMin: 14,
        xp: 200,
        summary: 'Cách các gia tộc giàu có và nhà quản lý quỹ phân bổ tài sản để vừa giàu chắc chắn theo thời gian, vừa tận dụng được các con sóng tăng trưởng.',
        keyTakeaways: [
          'Không bao giờ bỏ toàn bộ trứng vào 1 rổ, nhưng cũng không dàn trải quá 8–12 mã khiến không thể theo dõi nổi.',
          'Mô hình Core – Satellite: 60–70% tài sản Lõi (ETF chỉ số S&P 500 / VN30 / VNDIAMOND + Bluechip đầu ngành tích sản dài hạn) + 20–30% Vệ tinh (Swing Trading cổ phiếu tăng trưởng / Crypto Spot) + 10% Tiền mặt/Vàng phòng thủ.',
          'Tái cân bằng định kỳ (Rebalancing) mỗi 6–12 tháng tự động buộc bạn "bán bớt thứ tăng nóng, mua thêm thứ đang rẻ".',
        ],
        sections: [
          {
            heading: '1. Kiến trúc Danh mục Core – Satellite cho nhà đầu tư cá nhân',
            body: 'Ngay cả khi tài khoản Trading của bạn gặp một năm khó khăn, phần Lõi (Core) tích sản đều đặn vẫn âm thầm sinh lãi kép và giữ vững tâm lý cho bạn:',
            table: {
              headers: ['Tầng danh mục', 'Tỷ trọng gợi ý', 'Tài sản tiêu biểu', 'Cách vận hành'],
              rows: [
                ['Lõi Bền Vững (Core)', '60% – 70%', 'ETF VN30 / VNDIAMOND, SPY/VOO, Bluechip đầu ngành', 'DCA đều đặn hàng tháng, nắm giữ 5–20 năm, không bán hoảng loạn.'],
                ['Vệ Tinh Tăng Trưởng (Satellite)', '20% – 30%', 'Cổ phiếu Midcap dẫn sóng (CANSLIM/VCP), BTC/ETH Spot', 'Swing Trading có Stop-Loss chặt, rủi ro 1% mỗi lệnh, ăn sóng Giai đoạn 2.'],
                ['Đệm Phòng Thủ (Cash / Gold)', '10% – 20%', 'Tiền gửi kỳ hạn linh hoạt, Vàng, Trái phiếu an toàn', 'Quỹ cơ hội để mua tài sản siêu rẻ khi thị trường sụp đổ khủng hoảng.'],
              ],
            },
          },
        ],
      },
      {
        id: 'l6-2',
        title: 'Bản Kế Hoạch Giao Dịch (Trading Plan) & Quy Trình 10 Điểm Trước Khi Bấm Mua',
        durationMin: 15,
        xp: 220,
        summary: 'Chuyên gia không bao giờ ngẫu hứng. Mọi quyết định đều đi qua một Checklist 10 bước lạnh lùng trước khi chạm tay vào nút Đặt lệnh.',
        keyTakeaways: [
          'Quy trình 4 bước trước khi đánh tiền lớn: Backtest (kiểm thử quá khứ ≥ 50 lệnh) → Paper Trade (giả lập 1–2 tháng) → Tiền thật siêu nhỏ (3 tháng) → Nâng vốn dần.',
          'Checklist 10 điểm giúp loại bỏ 95% các lệnh bốc đồng do cảm xúc.',
          'Lộ trình 365 ngày thực tế để chuyển hóa từ F0 thành Trader có quy trình chuyên nghiệp.',
        ],
        sections: [
          {
            heading: '1. Checklist 10 Điểm Sống Còn Trước Khi Bấm Nút MUA',
            body: 'Nếu có hơn 2 câu trả lời là "KHÔNG", hãy đóng biểu đồ và bỏ qua lệnh đó — sẽ luôn có cơ hội đẹp hơn vào ngày mai:',
            bullets: [
              '1. Xu hướng thị trường chung (VN-Index / S&P 500 / BTC) có đang ủng hộ không?',
              '2. Cổ phiếu/tài sản có đang ở Giai đoạn 2 (trên SMA 50/200) và thuộc nhóm ngành dẫn dắt không?',
              '3. Doanh nghiệp có nền tảng cơ bản sạch (không dính 5 Red Flags, không sắp công bố tin sốc bất ngờ)?',
              '4. Điểm mua có nằm ngay vùng Hỗ trợ / Breakout nền giá chặt (không mua đuổi khi đã chạy quá xa EMA 20)?',
              '5. Khối lượng (Volume) có xác nhận sự tham gia của dòng tiền lớn không?',
              '6. Đã xác định rõ mức Stop-Loss cứng (nơi kịch bản bị chứng minh là SAI) trước khi mua chưa?',
              '7. Tỷ lệ Lợi nhuận / Rủi ro (R:R) tiềm năng có đạt tối thiểu 1:2 trở lên không?',
              '8. Đã tính Position Sizing để nếu dính Stop-Loss chỉ mất tối đa 1%–2% tổng vốn chưa?',
              '9. Tổng rủi ro của tất cả các lệnh đang mở cộng lại có dưới 6% tài khoản không?',
              '10. Tâm trạng hiện tại có đang bình tĩnh (không FOMO, không vừa thua lệnh muốn gỡ)?',
            ],
            callout: {
              type: 'mentor',
              title: 'Lời chúc của Người Thầy 40 Năm Kinh Nghiệm',
              content: 'Thị trường tài chính là trường đại học đắt giá nhất nhưng cũng công bằng nhất thế giới: nó thưởng hậu hĩnh cho sự kiên nhẫn, kỷ luật và khiêm tốn; và nó trừng phạt không thương tiếc sự tham lam, kiêu ngạo và lười học. Hãy thực hành thật kỹ trên Sàn Giả Lập (Paper Trading), ghi Nhật ký từng lệnh, và bạn sẽ làm chủ được trò chơi suốt đời!',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'q6-1',
        question: 'Trước khi đưa một chiến lược mới vào giao dịch bằng số vốn lớn, quy trình chuẩn của chuyên gia là gì?',
        options: [
          'Nghe nhóm chat hô hào rồi vào All-in thử vận may',
          'Backtest quá khứ → Paper Trading (giả lập) → Giao dịch tiền thật nhỏ → Tăng vốn dần khi có kỳ vọng dương',
          'Dùng Margin 5x ngay từ tuần đầu để kiểm tra tốc độ kiếm tiền',
          'Bỏ qua Stop-Loss để tránh bị quét',
        ],
        correctIndex: 1,
        explanation: 'Kiểm chứng từng bước giúp xác nhận lợi thế thống kê (Edge) và rèn tâm lý mà không phải trả "học phí cháy tài khoản".',
      },
      {
        id: 'q6-2',
        question: 'Trong mô hình danh mục Core – Satellite, phần Core (Lõi 60–70%) thường bao gồm những tài sản nào?',
        options: [
          'Cổ phiếu Penny đầu cơ và Meme Coin đòn bẩy 50x',
          'Quỹ ETF chỉ số uy tín (VN30, S&P 500) và cổ phiếu Bluechip đầu ngành nắm giữ dài hạn',
          '100% hợp đồng phái sinh ngắn hạn',
          'Chỉ 1 mã cổ phiếu duy nhất',
        ],
        correctIndex: 1,
        explanation: 'Phần Core tạo nền tảng tăng trưởng bền vững và lãi kép dài hạn bằng ETF chỉ số và doanh nghiệp đầu ngành chất lượng cao.',
      },
    ],
  },
];
