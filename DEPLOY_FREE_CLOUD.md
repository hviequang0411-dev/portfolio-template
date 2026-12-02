# Hướng dẫn Deploy Backend Spring Boot 3 + MySQL 8.0 Miễn phí 100% (Không cần thẻ tín dụng)

Kiến trúc hoàn toàn miễn phí để nhà tuyển dụng truy cập trang **Vercel** làm việc trực tiếp với **MySQL thật** (và bạn quản lý dữ liệu trực tiếp qua **DBeaver**):

```text
[Trình duyệt Nhà tuyển dụng]
        │
        ▼
[Frontend React trên Vercel (Free)]
        │  HTTPS REST API (/api/projects, /api/contact, ...)
        ▼
[Máy ảo Container Spring Boot 3 trên Render.com (Free, Singapore)]
        │  JDBC SSL
        ▼
[Cloud MySQL 8.0 trên Aiven.io (Free, 5GB, 0đ)] ◄── Kết nối trực tiếp bằng DBeaver trên máy bạn
```

---

## Bước 1: Tạo Cloud MySQL 8.0 miễn phí trên Aiven.io (0đ, không cần thẻ)

1. Truy cập **https://aiven.io/** và đăng nhập nhanh bằng tài khoản **GitHub** (hoặc Google).
2. Bấm **Create service** → chọn **MySQL**.
3. Chọn Cloud provider bất kỳ (ví dụ **DigitalOcean** hoặc **AWS**), chọn Region gần Việt Nam (**Singapore**), và chọn gói **Free** (`$0/month`).
4. Đặt tên service (ví dụ `portfolio-mysql-cloud`) → bấm **Create free service**.
5. Chờ ~2 phút trạng thái chuyển sang **Running**, sau đó sao chép 4 thông số trong trang **Overview**:
   - `Host` (ví dụ: `portfolio-mysql-xxx.g.aivencloud.com`)
   - `Port` (ví dụ: `15432`)
   - `Database name` (thường là `defaultdb`)
   - `User` (`avnadmin`) và `Password`

> **Kết nối DBeaver với Cloud MySQL**: Mở DBeaver → New Connection → MySQL → điền `Host`, `Port`, `Database`, `User`, `Password` của Aiven; ở tab *Driver properties* đặt `useSSL = true` (hoặc `sslMode = REQUIRED`). Từ giờ mọi dữ liệu bạn sửa trên DBeaver sẽ cập nhật thẳng lên website Vercel!

---

## Bước 2: Đưa Backend Spring Boot 3 lên Máy ảo miễn phí Render.com

Repo đã được cấu hình sẵn [`render.yaml`](./render.yaml), [`backend/Dockerfile`](./backend/Dockerfile) tối ưu cho RAM 512MB, và **`DatabaseBootstrapper.java`** tự động tạo đủ 7 bảng (`projects`, `skills`, `experiences`, `educations`, `certifications`, `timeline_items`, `contact_messages`) khi khởi động lần đầu.

1. Đẩy code mới nhất lên GitHub (`git push origin main`).
2. Truy cập **https://render.com/** và đăng nhập bằng **GitHub** (không cần thẻ tín dụng).
3. Bấm **New +** → chọn **Blueprint** (hoặc **Web Service**):
   - Kết nối repo `hviequang0411-dev/portfolio-template`.
   - Render sẽ tự nhận diện file `render.yaml` (gói **Free**, region **Singapore**, chạy từ `backend/Dockerfile`).
4. Nhập 3 biến môi trường (Environment Variables) lấy từ Aiven ở Bước 1:
   - **`SPRING_DATASOURCE_URL`**:
     ```text
     jdbc:mysql://<HOST_AIVEN>:<PORT_AIVEN>/<DB_NAME_AIVEN>?sslMode=REQUIRED&serverTimezone=UTC&characterEncoding=UTF-8
     ```
   - **`SPRING_DATASOURCE_USERNAME`**: `avnadmin` *(hoặc user Aiven cấp)*
   - **`SPRING_DATASOURCE_PASSWORD`**: `<MẬT_KHẨU_AIVEN>`
5. Bấm **Apply / Deploy Web Service** và chờ ~3–5 phút để Render build Docker image và chạy Spring Boot.
6. Khi Render báo **Live**, mở thử đường dẫn:
   `https://<ten-service-cua-ban>.onrender.com/api/health`
   Nếu thấy JSON:
   ```json
   {"status":"UP","database":"MySQL 8.0","schema":"portfolio_db"}
   ```
   là Backend + Cloud MySQL đã chạy online thành công 100%!

---

## Bước 3: Nối Vercel Frontend vào Backend vừa triển khai

1. Vào **Vercel Dashboard** → chọn project Portfolio của bạn → **Settings** → **Environment Variables**.
2. Thêm biến mới:
   - **Key**: `VITE_API_BASE_URL`
   - **Value**: `https://<ten-service-cua-ban>.onrender.com/api` *(không có dấu `/` ở cuối)*
3. Vào tab **Deployments** → bấm **Redeploy** bản mới nhất để Vite build lại với biến môi trường mới.
4. Mở trang Vercel của bạn: badge sẽ chuyển sang **`MySQL 8.0 Connected`** màu xanh lá, và tin nhắn nhà tuyển dụng gửi ở trang Contact sẽ lưu thẳng vào bảng `contact_messages` trên Aiven Cloud MySQL!

---

## Bước 4 (Mẹo giữ máy ảo Render luôn thức 24/7 — Miễn phí)

Gói Free của Render sẽ tự ngủ sau 15 phút không có người truy cập (lần mở lại tốn ~25 giây). Để nhà tuyển dụng mở trang lúc nào cũng nhanh tức thì (< 300ms):

1. Vào **https://cron-job.org/** (hoặc **https://uptimerobot.com/**) — đăng ký miễn phí không cần thẻ.
2. Tạo 1 lịch ping **HTTP GET** mỗi **10 phút** tới:
   `https://<ten-service-cua-ban>.onrender.com/api/health`
3. Máy ảo Spring Boot của bạn sẽ luôn ở trạng thái sẵn sàng 24/7!
