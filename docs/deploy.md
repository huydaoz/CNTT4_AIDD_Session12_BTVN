# Hướng dẫn triển khai (Deploy)

## Yêu cầu hệ thống
- **Node.js**: `>= 22.13.0` (sử dụng `node:sqlite` tích hợp sẵn).
- **npm**: đi kèm Node.js.

## Cài đặt và Build
```bash
npm install
npm run build
```
Lệnh `npm run build` sẽ biên dịch giao diện React/Vite vào thư mục `dist/`.

## Chạy ứng dụng (Production)
```bash
npm start
```
Mặc định server chạy ở cổng `3000` (hoặc biến môi trường `PORT`).

## Triển khai lên nền tảng đám mây (Render / Railway / Fly.io)
1. Kết nối repo GitHub với dịch vụ hosting hỗ trợ Node.js 22+.
2. **Build Command**: `npm install && npm run build`
3. **Start Command**: `npm start`
4. **Biến môi trường**: `PORT` (do nền tảng tự cấp), `NODE_ENV=production`.
5. **Lưu ý dữ liệu**: SQLite lưu trữ tại thư mục dữ liệu cục bộ; cần gắn Persistent Disk nếu muốn giữ dữ liệu qua các lần deploy lại.
