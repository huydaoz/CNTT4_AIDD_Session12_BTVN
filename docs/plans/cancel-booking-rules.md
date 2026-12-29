# Kế hoạch: Quy tắc từ chối khi hủy lịch đặt phòng

## Tiêu chí nghiệm thu (Acceptance Criteria)

1. **AC1 — Hủy lịch hợp lệ (chưa bắt đầu, đang `booked`)**:
   - **Làm gì**: Tạo một lịch đặt phòng trong tương lai (ví dụ `2026-12-30` từ `14:00` đến `15:00`), sau đó gọi `PATCH /api/bookings/:id/cancel` (hoặc bấm `Hủy lịch` -> `Xác nhận hủy` trên màn hình `Lịch của tôi`).
   - **Thấy gì**: API trả về `200 OK` với `{ ok: true, status: 'cancelled' }`. Trên giao diện, thẻ lịch chuyển nhãn sang `Đã hủy` và nút `Hủy lịch` biến mất.

2. **AC2 — Từ chối hủy lịch đã hủy (Trường hợp từ chối 1)**:
   - **Làm gì**: Với một lịch đã ở trạng thái `cancelled`, gọi lại `PATCH /api/bookings/:id/cancel`.
   - **Thấy gì**: API trả về `400 Bad Request` với `{ error: 'Lịch này đã được hủy trước đó' }`. Trạng thái lịch vẫn giữ nguyên là `cancelled`.

3. **AC3 — Từ chối hủy lịch đã bắt đầu (Trường hợp từ chối 2)**:
   - **Làm gì**: Với một lịch có thời điểm bắt đầu (`date` + `start_time`) nhỏ hơn hoặc bằng thời điểm hiện tại (ví dụ `2026-12-28` lúc `09:00–10:00`), gọi `PATCH /api/bookings/:id/cancel` (hoặc bấm `Hủy lịch` -> `Xác nhận hủy` trên giao diện).
   - **Thấy gì**: API trả về `400 Bad Request` với `{ error: 'Không thể hủy lịch đã bắt đầu' }`. Trên giao diện hiển thị thông báo lỗi, và lịch vẫn giữ nguyên trạng thái `Đã đặt` (`booked`).

4. **AC4 — Bảo toàn dữ liệu bản 0.1 và chuỗi lặp**:
   - **Làm gì**: Kiểm tra các lịch đã tạo từ bản 0.1 vẫn hiển thị bình thường trong `Lịch của tôi`, và khi hủy lịch lặp (`scope: 'following'`), nếu lịch gốc đã bắt đầu thì bị từ chối với lỗi `400`.
   - **Thấy gì**: Dữ liệu cũ không bị mất hoặc lỗi hiển thị; các buổi chưa bắt đầu vẫn hủy được bình thường.

## Các Task thực hiện

### Task 1: Từ chối hủy lịch đã hủy (`status !== 'booked'`)
- **Phạm vi**: Cập nhật `PATCH /api/bookings/:id/cancel` trong `server/index.js` để kiểm tra `existing.status === 'cancelled'` và trả về HTTP `400` kèm thông báo lỗi.
- **Test**: Thêm test trong `tests/cancel-rules.test.js`: `"từ chối hủy lịch đã hủy trước đó"`.
- **Cách kiểm**:
  - Đỏ: Chạy `npm test`, test mới trượt do server trả về `200` thay vì `400`.
  - Xanh: Cài đặt kiểm tra ở `server/index.js`, chạy `npm test` thấy toàn bộ test qua.

### Task 2: Từ chối hủy lịch đã bắt đầu (`startDateTime <= now`)
- **Phạm vi**: Cập nhật `PATCH /api/bookings/:id/cancel` trong `server/index.js` để so sánh thời gian bắt đầu của lịch (`date` + `start_time`) với thời gian hiện tại; nếu đã bắt đầu thì trả về HTTP `400` kèm thông báo lỗi.
- **Test**: Thêm test trong `tests/cancel-rules.test.js`: `"từ chối hủy lịch đã bắt đầu"`.
- **Cách kiểm**:
  - Đỏ: Chạy `npm test`, test mới trượt do server trả về `200` thay vì `400`.
  - Xanh: Cài đặt kiểm tra thời gian ở `server/index.js`, chạy `npm test` thấy toàn bộ test qua.
