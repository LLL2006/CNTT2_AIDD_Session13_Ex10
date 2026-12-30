# Phân tích: Tự soi mình (Lượt A) hay Nhờ người khác soi (Lượt B)

## 1. Bối cảnh và quy tắc thử nghiệm

- **Commit được soi chung:** `fa90dda` (`feat: filter rooms by minimum attendee capacity`) trên nhánh `master` của dự án `ex10/app` (sao chép từ `starter-booking-app`).
- **Tài liệu đối chiếu:** `docs/feature-request.md` và `AGENTS.md`.
- **Quy tắc:** Cả hai lượt dùng cùng một câu yêu cầu, soi cùng commit `fa90dda`, và không lượt nào được phép sửa tệp trong lúc review.
- **Câu yêu cầu dùng chung cho cả Lượt A và Lượt B:**

```text
Hãy review commit `fa90dda` trong `e:\AIDD\AIDD-SS13\ex10\app` đối chiếu với yêu cầu trong `docs/feature-request.md` và `AGENTS.md`.
Yêu cầu:
1. Chỉ đọc/kiểm tra, KHÔNG sửa bất kỳ tệp nào.
2. Liệt kê tất cả các phát hiện (lỗi logic, edge case, UX/UI, thiếu test, sai yêu cầu...) kèm mức độ (Cao/Trung bình/Thấp) và dẫn chứng cụ thể (tệp, dòng, hành vi).
3. Nếu có thể, tự kiểm chứng bằng cách đọc code liên quan hoặc chạy lệnh đọc/test không sửa file.
```

---

## 2. Bảng gộp phát hiện từ Lượt A và Lượt B

| # | Phát hiện | Mức độ | Lượt nào thấy | Đã tự kiểm chưa | Đúng hay sai | Xử lý sau review |
|---|---|---|---|---|---|---|
| 1 | Khi `rooms` rỗng (do lỗi API hoặc DB trống) và `minCapacity === null`, nhánh `visibleRooms.length === 0` vẫn chạy và in `"Không có phòng nào chứa được từ  người."` (mất số do `null`) chồng dưới thông báo lỗi API (`src/RoomsView.jsx:74-76`). | Trung bình | Cả A và B | A: Đọc diff. B: Đọc toàn bộ `RoomsView.jsx` (chỉ ra thêm điều kiện `!error`). | **Đúng** | Đã sửa: tách điều kiện `error ? null : ...` và phân biệt `minCapacity !== null` với trường hợp chưa có phòng. |
| 2 | Thiếu hoàn toàn test tự động cho logic validate và lọc số người (`src/RoomsView.jsx`, `tests/`). | Trung bình | Cả A và B | A: Chạy `npm test` (27 test cũ). B: Đọc `package.json` và `tests/` (chưa chạy được shell). | **Đúng** | Đã sửa: tách logic ra `src/roomFilter.js` và viết 4 unit test trong `tests/roomFilter.test.js`. |
| 3 | Thiếu thuộc tính accessibility (`aria-invalid`, `aria-describedby`, `role="alert"`) và viền báo lỗi trực quan trên ô input lọc (`src/RoomsView.jsx:57-70`, `src/styles.css`). | Thấp | Chỉ B | B: Đọc trực tiếp `RoomsView.jsx` và `styles.css`. | **Đúng** | Đã sửa: thêm `aria-invalid`, `aria-describedby`, `role="alert"` và class `.is-invalid`. |
| 4 | Chuỗi chữ số quá lớn vượt `Number.MAX_SAFE_INTEGER` biến thành `1e+21` hoặc `Infinity`, in ra `"Không có phòng nào chứa được từ Infinity người."` (`src/RoomsView.jsx:37-38, 75`). | Thấp | Chỉ B | B: Phân tích biểu thức `/^\d+$/.test(...) && Number(...) > 0`. | **Đúng** | Đã sửa: kiểm tra `Number.isSafeInteger(parsed)` trong `parseMinCapacity`. |
| 5 | Khi nhập sai (số âm/chữ), danh sách phòng vẫn hiển thị tất cả bên dưới dòng báo lỗi `capacityError` (`src/RoomsView.jsx:43-44`). | Thấp | Chỉ A | A: Đọc diff `RoomsView.jsx`. | **Tùy bối cảnh / Không phải lỗi** | Giữ nguyên vì đáp ứng đúng yêu cầu *"báo lại cho người dùng, đừng để màn hình trắng"*. |
| 6 | Backend `GET /api/rooms` (`server/index.js`) chưa hỗ trợ tham số `minCapacity`. | Thấp | Chỉ A | A: Đọc `server/index.js`. | **Sai / Ngoài phạm vi** | Không sửa vì `docs/feature-request.md` chỉ yêu cầu lọc ở màn `Phòng họp` (UI), không yêu cầu đổi API. |

---

## 3. Bảng so sánh Lượt A và Lượt B

| Tiêu chí | Lượt A (cùng hội thoại làm tính năng) | Lượt B (hội thoại mới / subagent độc lập) |
|---|---|---|
| **Số phát hiện đúng** | **2** (#1, #2) | **4** (#1, #2, #3, #4) |
| **Số phát hiện sai / ngoài phạm vi** | **2** (#5 tùy bối cảnh, #6 ngoài phạm vi) | **0** |
| **Đường sai có được thử không?** | Có kiểm tra lại diff và đối chiếu nhanh trong đầu, nhưng vẫn bị thiên kiến xác nhận (confirmation bias) từ lúc tự thiết kế nên bỏ sót a11y (#3) và số cực lớn (#4), đồng thời tự suy diễn thêm yêu cầu backend (#6). | Có đọc lại toàn bộ các tệp liên quan (`RoomsView.jsx`, `styles.css`, `server/index.js`, `AGENTS.md`, `feature-request.md`) từ góc nhìn người mới, phát hiện được các trường hợp biên (#3, #4); tuy nhiên do chạy ở subagent read-only bị hạn chế quyền shell nên chưa chạy trực tiếp `npm test` / `npm run build` để kiểm chứng runtime. |
| **Thời gian** | Nhanh (~vài giây, 1 lượt đọc `git show fa90dda`, ít ngữ cảnh phát sinh). | Chậm hơn (~2 phút, phải đọc lại toàn bộ codebase liên quan từ đầu vì không có trí nhớ hội thoại trước). |

---

## 4. Kết luận: Khi nào dùng cách nào?

1. **Dùng Lượt A (review ngay trong cùng hội thoại)** khi:
   - Thay đổi nhỏ, cục bộ (1–2 tệp), cần kiểm tra nhanh lỗi cú pháp, thiếu test, hoặc đối chiếu nhanh xem đã làm đủ các đầu mục vừa bàn chưa.
   - Muốn tiết kiệm thời gian và chi phí ngữ cảnh trước khi bàn giao.
2. **Dùng Lượt B (mở hội thoại mới để review)** khi:
   - Tính năng có nhiều trạng thái giao diện, edge case nhập liệu, hoặc liên quan đến quy tắc sản phẩm (`AGENTS.md`, yêu cầu khách hàng).
   - Cần góc nhìn khách quan để phá "điểm mù" (confirmation bias) của chính phiên vừa code — như trong bài này, chỉ có Lượt B mới bắt được lỗi `Infinity` khi nhập số quá lớn và thiếu a11y trên ô input, đồng thời không bị sa đà vào việc tự nghĩ thêm yêu cầu ngoài phạm vi.
   - **Thực hành tốt nhất:** Code xong ở hội thoại hiện tại -> tự chạy test/build (Lượt A) -> mở hội thoại mới (Lượt B) kèm ngữ cảnh sạch và quyền chạy test/đọc file để soi chéo lần cuối trước khi merge.
