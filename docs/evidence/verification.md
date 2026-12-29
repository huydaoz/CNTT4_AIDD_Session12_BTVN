# Bảng kiểm bản 0.2 (lưu thành docs/evidence/verification.md)

Link chạy: Chưa có bản trên mạng (chạy cục bộ bằng `npm start`) | Commit gắn tag v0.2: (cập nhật sau khi gắn tag)

## Đỏ rồi xanh

| Task | Test trượt lúc đỏ (tên, lý do) | Kết quả lúc xanh | `git diff` tệp test trống? |
|---|---|---|---|
| Task 1: Từ chối hủy lịch đã hủy | `từ chối hủy lịch đã hủy trước đó` — trượt do server trả `200` thay vì `400` (`docs/evidence/red-1.txt`) | 9/9 test qua (`docs/evidence/green-1.txt`) | Có (trống) |
| Task 2: Từ chối hủy lịch đã bắt đầu | `từ chối hủy lịch đã bắt đầu` — trượt do server trả `200` thay vì `400` (`docs/evidence/red-2.txt`) | 10/10 test qua (`docs/evidence/green-2.txt`) | Có (trống) |

## Thử bỏ quy tắc

| Quy tắc tạm bỏ | Test nào trượt | Đã khôi phục? |
|---|---|---|
| Kiểm tra `bookingStart <= new Date()` trong `server/index.js` | `từ chối hủy lịch đã bắt đầu` (`200 !== 400`) | Đã khôi phục bằng `git restore server/index.js` |

## Thử trên trình duyệt

| Tiêu chí | Ở máy | Trên mạng |
|---|---|---|
| AC1: Hủy lịch hợp lệ (chưa bắt đầu) | Kiểm qua API & `npm run build` | Chưa triển khai |
| AC2: Từ chối hủy lịch đã hủy | Kiểm qua API (`tests/cancel-rules.test.js`) | Chưa triển khai |
| AC3: Từ chối hủy lịch đã bắt đầu | Kiểm qua API (`tests/cancel-rules.test.js`) | Chưa triển khai |
| AC4: Dữ liệu bản 0.1 & chuỗi lặp | Toàn bộ 8 test bản 0.1 vẫn qua | Chưa triển khai |

## Dữ liệu từ bản 0.1
Toàn bộ 8 test hiện có của bản 0.1 trong `tests/booking-basics.test.js` đều qua sau khi hoàn thành bản 0.2.

## Cách quay lại bản 0.1
```bash
git checkout v0.1
```
