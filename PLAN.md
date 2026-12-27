# PLAN.md - Web Học Tập & Kiểm Tra Giải Tích 1 (285 Câu — Bản v2.0)

> **Dành cho AI:** Đọc kỹ toàn bộ file này trước khi chỉnh sửa code. Chủ dự án là người chưa biết lập trình, chạy web tĩnh trực tiếp trên GitHub Pages (100% HTML/CSS/JS thuần, không cài đặt, không build).

## 1. Mục tiêu bản nâng cấp v2.0
Biến bộ khung v1.0 thành một **ứng dụng học tập Giải Tích 1 sinh động, trực quan và giàu tương tác** cho đủ 285 câu (21 dạng bài, 5 tập), vẫn giữ nguyên cấu trúc gọn nhẹ không cần backend.

### Các tab & tính năng cốt lõi v2.0
1. **Tab Tổng quan (Dashboard):**
   - Thống kê trực quan: vòng tròn % tiến độ tổng (trên 285 câu), chuỗi ngày học liên tiếp (**Streak**), điểm kinh nghiệm (**XP & Cấp độ**), biểu đồ thanh tiến độ theo từng Tập và 5 độ khó.
   - **Câu hỏi của ngày (Daily Challenge):** Chọn ngẫu nhiên cố định theo ngày hiện tại để người học làm nhanh kiếm XP.
   - **Bản đồ 285 câu (Heatmap kiểu LeetCode):** Lưới 285 ô đánh số `1..285` đổi màu theo trạng thái (`Đã hiểu`, `Cần xem lại`, `Đánh dấu sao`, `Chưa làm`), bấm vào ô nhảy thẳng tới câu đó.
   - **Bảng Huy hiệu (Achievements):** Tự mở khóa theo mốc (10 câu, 50 câu, xong từng Tập, chinh phục câu Rất khó, đạt 8+ điểm thi thử...).
   - **Sao lưu & Khôi phục tiến độ:** Xuất/Nhập toàn bộ dữ liệu học tập (`localStorage`) dưới dạng file `.json`.

2. **Tab Lý thuyết & Flashcard:**
   - Xem lý thuyết trọng tâm 5 Tập (từ `window.GT1_DATA.parts`).
   - **Chế độ Flashcard lật thẻ:** Lọc theo Tập, hiệu ứng lật 3D mượt mà (đọc từ `window.GT1_TIPS.flashcards`), đánh dấu "Đã thuộc / Ôn lại", phát âm thanh lật thẻ qua `GT1_AUDIO.playFlip()`.

3. **Tab Luyện tập phân loại (nâng cấp):**
   - Bộ lọc đa điều kiện giữ nguyên từ v1.0 (Tập, Dạng bài, 5 Độ khó, Trạng thái, Tìm kiếm không dấu) + thêm lọc nhanh **"Hàng đợi câu hay sai"** (gom các câu `Cần xem lại` và câu từng chấm `< 1đ` trong Phòng Kiểm tra).
   - **Nút "Gợi ý hướng làm" (Hint):** Đọc mẹo nhận diện & bẫy hay sai của đúng `typeId` từ `window.GT1_TIPS.typeHints` trước khi mở lời giải.
   - **Chế độ Tập trung (Focus Mode) + Phím tắt:** Chuyển đổi giữa *Xem danh sách* và *Xem từng câu 1* (hỗ trợ phím `←`/`→` chuyển câu, `Space` ẩn/hiện lời giải, `H` xem gợi ý, `S` đánh dấu sao).
   - **Bảng nháp vẽ tay (Canvas Scratchpad):** Hộp thoại vẽ nháp trực tiếp bằng chuột/cảm ứng (chọn 3 màu bút, tẩy, xóa bảng) mở được ở cả Luyện tập và Phòng Kiểm tra.

4. **Tab Phòng Kiểm tra (nâng cấp):**
   - Giữ toàn bộ tính năng v1.0 + thêm chế độ **"Tạo đề từ các câu yếu"** (lấy ưu tiên từ hàng đợi câu hay sai).
   - **In đề / Xuất PDF (`window.print()`):** Định dạng `@media print` sạch đẹp, cho phép chọn *Chỉ in đề* hoặc *In kèm lời giải*.
   - **Âm thanh & Pháo hoa:** Tiếng *tích tắc* ở 10 giây cuối (`GT1_AUDIO.playTick()`), tiếng *chúc mừng* (`GT1_AUDIO.playFanfare()`) + hiệu ứng pháo hoa giấy Canvas khi đạt $\ge 8/10$.

5. **Tiện ích toàn trang (Thanh Header):**
   - **3 Giao diện màu:** Sáng hiện đại (`light`), Tối dịu mắt (`dark`), Giấy ấm (`sepia`).
   - **Đồng hồ Pomodoro mini:** Hẹn giờ 25 phút học / 5 phút nghỉ ngay trên header, hết giờ kêu chuông (`GT1_AUDIO.playBell()`).
   - **Bộ điều khiển Âm thanh:** Bật/Tắt SFX và Bật/Tắt tiếng mưa tập trung kèm thanh chỉnh âm lượng (`window.GT1_AUDIO`).
   - **Bảng công thức mở rộng 5 Tập:** Đọc từ `window.GT1_TIPS.formulaGroups` có ô tìm kiếm công thức nhanh.

---

## 2. Cấu trúc file dự án (thư mục gốc)
- `PLAN.md`, `TASKS.md`, `LOG.md`: Hồ sơ điều phối 3 AI.
- `index.html`, `style.css`, `script.js`: Giao diện và logic chính (do Claude phụ trách).
- `audio.js`: Bộ âm thanh Web Audio API (do Gemini viết sẵn).
- `data-p1.js` đến `data-p5.js`: Dữ liệu 285 câu + Lý thuyết 5 Tập (đã hoàn tất).
- `data-tips.js`: Mẹo 21 dạng bài, 25 Flashcard và Bảng công thức 5 Tập (do ChatGPT tạo).

---

## 3. Hợp đồng dữ liệu & API toàn cục (Contracts)
1. **`window.GT1_DATA`** (đã có trong `data-p1.js`..`data-p5.js`): `{ parts: [...], questions: [...] }` (285 câu, `id: 1..285`, `difficulty: "de"|"trung-binh"|"kha"|"kho"|"rat-kho"`).
2. **`window.GT1_TIPS`** (trong `data-tips.js` — cần phòng vệ nếu file chưa nạp):
   - `typeHints[typeId]` → `{ method, trap }`
   - `flashcards` → `[{ id, partId, category, front, back }, ...]`
   - `formulaGroups` → `[{ title, items: [...] }, ...]`
3. **`window.GT1_AUDIO`** (trong `audio.js` — cần gọi an toàn kiểu `window.GT1_AUDIO?.playSuccess()`):
   - Điều khiển: `isEnabled()`, `toggle()`, `isRainPlaying()`, `toggleRain()`, `getRainVolume()`, `setRainVolume(v)`
   - Hiệu ứng: `playClick()`, `playFlip()`, `playHint()`, `playSuccess()`, `playTick()`, `playBell()`, `playFanfare()`

---

## 4. Quy tắc kỹ thuật & Phân vai nhóm AI
1. **100% HTML/CSS/JS thuần:** Không framework, không npm/build. Đường dẫn tương đối `./...` chuẩn GitHub Pages.
2. **Thứ tự nạp script trong `index.html`:** KaTeX + auto-render → `audio.js` → `data-p1.js`..`data-p5.js` → `data-tips.js` → `script.js`.
3. **Hiển thị Toán an toàn:** Dùng KaTeX (`$...$` và `$$...$$`), luôn dùng `textContent` cho nội dung câu hỏi/lời giải để tránh lỗi dấu `< >`, bọc cuộn ngang cho công thức dài.
4. **Xuất nguyên file hoàn chỉnh:** Không cắt bớt code bằng `// ... giữ nguyên`.
5. **Phân vai:**
   - **Gemini (Đội trưởng):** Thiết kế kiến trúc, viết `audio.js`, duyệt báo cáo & dữ liệu, chốt bản cuối.
   - **ChatGPT (Kiểm thử & Nội dung):** Soi lỗi 285 câu, biên soạn `data-tips.js` và góp ý UX.
   - **Claude (Code & Giao diện):** Nâng cấp `index.html`, `style.css`, `script.js` lên bản v2.0 đẹp mắt, mượt trên cả máy tính và điện thoại.
