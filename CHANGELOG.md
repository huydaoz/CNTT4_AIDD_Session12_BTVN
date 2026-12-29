# Changelog

## v0.2 (2026-12-29)
- **Tính năng mới**: Bổ sung quy tắc từ chối khi hủy lịch đặt phòng (`PATCH /api/bookings/:id/cancel`):
  - Từ chối hủy lịch đã được hủy trước đó (`status === 'cancelled'`), trả về HTTP `400` với thông báo `"Lịch này đã được hủy trước đó"`.
  - Từ chối hủy lịch đã bắt đầu (`date` + `start_time` <= thời điểm hiện tại), trả về HTTP `400` với thông báo `"Không thể hủy lịch đã bắt đầu"`.
- **Tài liệu & Kiểm thử**:
  - Thêm kế hoạch `docs/plans/cancel-booking-rules.md`.
  - Thêm bộ test `tests/cancel-rules.test.js` theo quy trình Đỏ -> Xanh.
  - Thêm hướng dẫn triển khai `docs/deploy.md`.

## v0.1
- Bản khởi tạo từ `starter-booking-app` với các chức năng đặt phòng, xem phòng họp, xem lịch của tôi và hủy lịch cơ bản.
