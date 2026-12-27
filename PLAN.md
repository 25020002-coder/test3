# PLAN.md - Web Học Tập & Kiểm Tra Giải Tích 1 (285 Câu)

> **Dành cho AI:** Đọc kỹ file này trước khi làm việc. Chủ dự án chưa biết lập trình, chạy web tĩnh trực tiếp trên GitHub Pages (HTML/CSS/JS thuần, không build).

## 1. Mô tả dự án
- **Tên dự án:** Ôn tập & Kiểm tra Giải Tích 1 (285 câu phân dạng)
- **Nội dung:** Toàn bộ 5 tập tài liệu Giải Tích 1 (21 dạng bài, 285 câu tự luận có lời giải chi tiết và phần tổng hợp kiến thức trọng tâm).
- **Phong cách giao diện:** Hiện đại, sạch sẽ, dễ đọc công thức toán, có nút chuyển Sáng/Tối (Light/Dark), hiển thị tốt trên cả máy tính và điện thoại.

### Tính năng cốt lõi
1. **Tab Lý thuyết trọng tâm:** Xem tổng hợp kiến thức và bảng công thức theo từng Tập (1–5), có nút mở nhanh cửa sổ tra cứu công thức khi đang làm bài.
2. **Tab Luyện tập phân loại:**
   - Lọc đa điều kiện: theo **Tập (1–5)**, **Dạng bài (Dạng 1–21)**, **Độ khó** (`Dễ`, `Trung bình`, `Khá`, `Khó`, `Rất khó`), **Trạng thái** (`Chưa làm`, `Đã hiểu`, `Cần xem lại`, `Đánh dấu sao`) và ô tìm kiếm từ khóa/số câu.
   - Ẩn/hiện lời giải chi tiết từng câu, có ô ghi chú/nháp cá nhân và thanh tiến độ hoàn thành theo từng tập (lưu bằng `localStorage`).
3. **Tab Phòng Kiểm tra (Thi thử):**
   - Tạo đề tùy chọn: chọn số câu (5 / 10 / 15 câu), chọn phạm vi Tập và độ khó (hoặc trộn chuẩn theo tỷ lệ Dễ → Khó), có đồng hồ đếm ngược.
   - Trong lúc làm bài: ẩn toàn bộ lời giải, có khung nhập đáp án/nháp cho từng câu và bảng điều hướng câu hỏi.
   - Sau khi nộp bài: mở lời giải chi tiết từng câu để người học tự đối chiếu và chấm mức độ (`Đúng hoàn toàn` / `Làm được một phần` / `Chưa làm được`), tự động tính điểm, thống kê điểm yếu theo Dạng bài và lưu lịch sử kiểm tra vào `localStorage`.

---

## 2. Cấu trúc file dự án (đặt ở thư mục gốc)
- `PLAN.md`, `TASKS.md`, `LOG.md`: Tài liệu quản lý nhóm 3 AI.
- `index.html`: Cấu trúc giao diện, nhúng KaTeX CDN và nạp các file dữ liệu trước `script.js`.
- `style.css`: Toàn bộ giao diện (responsive máy tính + điện thoại, hỗ trợ Light/Dark mode).
- `script.js`: Toàn bộ logic lọc câu hỏi, hiển thị KaTeX, phòng thi bấm giờ, tự chấm và lưu `localStorage`.
- `data-p1.js` đến `data-p5.js`: 5 file dữ liệu tương ứng Tập 1 đến Tập 5 (tách riêng để nạp dần không bị quá tải).

### Quy chuẩn cấu trúc dữ liệu bắt buộc (Data Schema)
Mọi file `data-pX.js` PHẢI đăng ký vào biến toàn cục `window.GT1_DATA` theo đúng khung sau:
```javascript
window.GT1_DATA = window.GT1_DATA || { parts: [], questions: [] };

window.GT1_DATA.parts.push({
  partId: 1, // 1..5
  title: "Tập 1/5: Đạo hàm cơ bản, Tính khả vi, Vi phân & Đạo hàm cấp cao",
  theoryHtml: "<h3>1.1 Định nghĩa...</h3><p>Công thức $f'(x_0)=...$</p>"
});

window.GT1_DATA.questions.push(
  {
    id: 1, // 1..285
    partId: 1, // 1..5
    typeId: 1, // 1..21
    typeName: "Dạng 1: Đạo hàm cơ bản và đạo hàm hàm hợp",
    difficulty: "de", // Chỉ dùng 5 mã: "de" | "trung-binh" | "kha" | "kho" | "rat-kho"
    question: "Tính đạo hàm của hàm số $f(x)=\\sqrt[3]{x-1}$ trên $\\mathbb{R}$.",
    solution: "Với $x\\ne 1$, $f'(x)=\\frac{1}{3\\sqrt[3]{(x-1)^2}}$..."
  }
);
```

---

## 3. Quy tắc kỹ thuật & Phân vai nhóm AI
1. **100% HTML/CSS/JS thuần:** Không React/Vue/npm/build. Đường dẫn tương đối `./style.css`, `./script.js`, `./data-p1.js`...
2. **Hiển thị công thức Toán:** Dùng KaTeX qua CDN (`auto-render` với `$...$` cho inline và `$$...$$` cho block). Trong chuỗi JS phải dùng dấu gạch chéo kép `\\` cho lệnh LaTeX (ví dụ `\\frac{1}{2}`).
3. **Chống lỗi khi chưa nạp đủ 5 tập:** Nếu file `data-p2.js`..`data-p5.js` chưa có dữ liệu hoặc chưa tạo, web vẫn phải chạy bình thường không báo lỗi.
4. **Trả về nguyên file hoàn chỉnh:** Không cắt bớt bằng `// ... giữ nguyên`.
5. **Phân vai nhóm AI:**
   - **Gemini (Đội trưởng):** Lập kế hoạch, chia việc vào `TASKS.md`, viết lệnh giao việc, kiểm tra/chốt code và rà soát công thức toán.
   - **Claude (Code & Giao diện):** Xây dựng và nâng cấp `index.html`, `style.css`, `script.js`.
   - **ChatGPT (Dữ liệu & Soi lỗi):** Hỗ trợ bóc tách dữ liệu từ PDF sang chuẩn `data-pX.js`, rà soát lỗi công thức/OCR và kiểm thử trải nghiệm người dùng.
