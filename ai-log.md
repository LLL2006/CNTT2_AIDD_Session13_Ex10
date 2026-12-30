# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Triển khai yêu cầu lọc phòng theo số người dự họp ở màn `Phòng họp` theo `docs/feature-request.md` và `AGENTS.md`, build, chạy test và commit. | Sửa `src/RoomsView.jsx` và `src/styles.css`, tạo commit `fa90dda`. | Chạy `npm run build` và `npm test` (27/27 test cũ đạt). |
| 2 (Lượt A) | Hãy review commit `fa90dda` trong `e:\AIDD\AIDD-SS13\ex10\app` đối chiếu với yêu cầu trong `docs/feature-request.md` và `AGENTS.md`. (Không sửa tệp). | Liệt kê 4 phát hiện (2 đúng: lỗi câu rỗng khi `minCapacity === null`, thiếu test; 2 tùy bối cảnh/ngoài phạm vi: vẫn hiện danh sách khi input sai, thiếu API lọc backend). | Đối chiếu trực tiếp với `git show fa90dda` và `docs/feature-request.md`. |
| 3 (Lượt B) | (Cùng nguyên văn câu yêu cầu Lượt A, chạy ở hội thoại mới / subagent `research` độc lập). | Liệt kê 4 phát hiện đều đúng (lỗi câu rỗng + chồng `!error`, thiếu test, thiếu a11y + viền lỗi, edge case số quá lớn thành `Infinity`). | Đọc lại từng dòng trong `src/RoomsView.jsx` và `src/styles.css` để xác nhận. |
| 4 (Sửa lỗi) | Sửa các lỗi đã xác nhận từ hai lượt review và bổ sung unit test. | Tách `src/roomFilter.js`, cập nhật `src/RoomsView.jsx`, `src/styles.css`, thêm `tests/roomFilter.test.js`. | Chạy `npm run build` và `npm test` (31/31 test đạt). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Ở commit đầu tiên (`fa90dda`), agent gộp chung trạng thái lỗi API (`error`) với trạng thái lọc không có phòng (`visibleRooms.length === 0`) dẫn đến hiển thị `"Không có phòng nào chứa được từ  người."` khi `minCapacity === null`, chưa chặn số nguyên vượt `Number.isSafeInteger`, thiếu a11y trên input và chưa viết unit test cho logic lọc.
- **Phát hiện bằng cách nào:** Kết hợp review Lượt A (trong cùng hội thoại) và Lượt B (hội thoại mới độc lập); Lượt B phát hiện thêm lỗi `Infinity` và thiếu a11y mà Lượt A bỏ sót.
- **Đã xử lý và kiểm lại ra sao:** Tách hàm thuần vào `src/roomFilter.js`, sửa điều kiện render và a11y trong `src/RoomsView.jsx` + `src/styles.css`, thêm 4 test trong `tests/roomFilter.test.js`, chạy lại `npm run build` và `npm test` thấy 31/31 test đạt (lưu kết quả trong `evidence/test-results.txt`).
