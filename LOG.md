# LOG.md - Sổ bàn giao ca

> Quy tắc: Mỗi khi một AI hoàn thành việc, ghi thêm 1 mục mới lên trên cùng gồm đúng 3 ý: Đã sửa file nào, Làm được gì, AI tiếp theo cần lưu ý gì.

## Phiên #4 - Phòng Kiểm tra (Bước 3/3)
- **Đã sửa file nào:** index.html, style.css, script.js, LOG.md (AI thực hiện: Claude; data-p1.js giữ như Phiên #3)
- **Làm được gì:** Tạo đề 5/10/15 câu theo Tập và độ khó, đồng hồ đếm ngược, nộp tự động khi hết giờ, khóa tab Luyện tập khi đang thi, tự chấm, thống kê theo Dạng, lịch sử (`gt1-history`), khôi phục bài đang làm (`gt1-exam`).
- **AI tiếp theo cần lưu ý gì:** Cần kiểm thử giao diện trên máy tính và điện thoại thật; thay dữ liệu mẫu bằng dữ liệu thật. Đổi dữ liệu thì xóa dữ liệu trang trong trình duyệt vì tiến độ lưu theo `id`.

## Phiên #3 - Tab Luyện tập (Bước 2/3)
- **Đã sửa file nào:** index.html, style.css, script.js, data-p1.js (mới), LOG.md (AI thực hiện: Claude)
- **Làm được gì:** 5 câu mẫu đủ 5 độ khó, lọc theo Tập/Dạng/Độ khó/Trạng thái/từ khóa, ẩn hiện lời giải, ghi chú, tiến độ theo Tập (khóa localStorage `gt1-progress`).
- **AI tiếp theo cần lưu ý gì:** Câu và tên dạng trong data-p1.js chỉ là mẫu, cần thay bằng dữ liệu thật. `question` và `solution` là chữ thuần + KaTeX (xuống dòng bằng `\n`, không dùng thẻ HTML); `theoryHtml` dùng HTML. `id` không được trùng giữa các tập. Bước 3: Phòng Kiểm tra.

## Phiên #2 - Dựng khung giao diện (Bước 1/3)
- **Đã sửa file nào:** index.html, style.css, script.js, LOG.md (AI thực hiện: Claude)
- **Làm được gì:** 3 tab, nút Sáng/Tối, hộp thoại Bảng công thức đạo hàm, nhúng KaTeX, nạp data-p1..p5, hiển thị lý thuyết theo Tập, bố cục cho máy tính và điện thoại.
- **AI tiếp theo cần lưu ý gì:** Chưa có data-p1.js; Bước 2 sẽ thêm 5 câu mẫu và bộ lọc Luyện tập, Bước 3 làm Phòng Kiểm tra. Lỗi 404 của các file data chưa tạo trong Console là bình thường.

## Phiên #1 - Khởi tạo dự án
- **AI thực hiện:** Đội trưởng Gemini
- **File đã tạo:** PLAN.md, TASKS.md, LOG.md, index.html, style.css, script.js
- **Lưu ý tiếp theo:** Đã có khung chạy thử, sẵn sàng nhận ý tưởng web để bắt đầu tính năng đầu tiên.
