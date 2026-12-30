# Biên bản review

Phạm vi review: Commit `fa90dda` (`feat: filter rooms by minimum attendee capacity`) trong `ex10/app`
Ngày review: 30/12/2026

| # | Phát hiện | Mức agent xếp | Đã kiểm bằng cách nào | Phân loại | Quyết định và lý do |
|---|---|---|---|---|---|
| 1 | Khi `rooms` rỗng (API lỗi hoặc DB trống) và `minCapacity === null`, UI hiện `"Không có phòng nào chứa được từ  người."` dưới thông báo lỗi API (`src/RoomsView.jsx`). | Trung bình | Đọc `src/RoomsView.jsx` dòng 74–76 | đã xác nhận | **Sửa:** Không render câu lọc rỗng khi `error` đang có, và tách thông báo khi `minCapacity === null`. |
| 2 | Thiếu unit test / automated test cho logic validate và lọc số người (`src/RoomsView.jsx`, `tests/`). | Trung bình | Kiểm tra thư mục `tests/` và chạy `npm test` | đã xác nhận | **Sửa:** Tách helper thuần `src/roomFilter.js` và thêm 4 test trong `tests/roomFilter.test.js`. |
| 3 | Ô input lọc thiếu `aria-invalid`, `aria-describedby`, `role="alert"` và viền báo lỗi khi nhập sai (`src/RoomsView.jsx`, `src/styles.css`). | Thấp | Đọc `src/RoomsView.jsx` dòng 57–70 và `src/styles.css` | đã xác nhận | **Sửa:** Bổ sung thuộc tính a11y và class `.is-invalid`. |
| 4 | Nhập chuỗi chữ số quá lớn biến thành `Infinity` / `1e+21` trong thông báo kết quả (`src/RoomsView.jsx`). | Thấp | Kiểm tra logic `Number(trimmed)` với chuỗi dài | đã xác nhận | **Sửa:** Kiểm tra `Number.isSafeInteger(parsed)` trong `parseMinCapacity`. |
| 5 | Khi nhập sai vẫn hiện toàn bộ danh sách phòng bên dưới thông báo lỗi. | Thấp | Đối chiếu `docs/feature-request.md` | đúng nhưng đã biết | **Giữ nguyên:** Đúng yêu cầu *"báo lại cho người dùng, đừng để màn hình trắng"*. |
| 6 | Backend `GET /api/rooms` chưa hỗ trợ query `minCapacity`. | Thấp | Đối chiếu `docs/feature-request.md` và `server/index.js` | sai | **Bỏ qua:** Ngoài phạm vi yêu cầu (chị Linh chỉ yêu cầu lọc ở màn `Phòng họp`). |

Phân loại: đã xác nhận / đúng nhưng đã biết / tùy bối cảnh / chưa kiểm / sai.
