# TÓM TẮT DỰ ÁN WEB ĐẶT VÉ DU LỊCH (TOURVIET)

> File này tóm tắt toàn bộ bối cảnh, kiến trúc, những tính năng đã phát triển (Dành cho AI khác đọc để tiếp nối công việc không cần phân tích lại từ đầu).

## 1. CÔNG NGHỆ SỬ DỤNG
- **Frontend:** ReactJS, Vite, Tailwind CSS (Kết hợp Custom CSS classes). React Router DOM. State Management (React Context).
- **Backend:** Node.js, Express, Sequelize (ORM), MySQL.
- **Authentication:** JWT, Local Storage.

## 2. NHỮNG HẠNG MỤC ĐÃ HOÀN THÀNH (DONE)

### A. Giao diện (UI/UX) - Định hướng "Luxury, Hiện đại, Chuyên nghiệp":
1. **Design System & Typography:**
   - Ứng dụng font chủ đạo `Playfair Display` (Heading) và `DM Sans` (Body).
   - Thiết lập CSS Variables đồng bộ (Xanh ngọc `#0d5c63` làm Primary, viền `border-radius: var(--radius-xl)`, bóng đổ mây mềm mại).
2. **Trang Chủ (Home):**
   - **Hero Banner:** Load trực tiếp 3 ảnh local chất lượng cao cực nét (Vịnh Hạ Long, Phú Quốc, Hội An) để chống chế rate-limit/lỗi ảnh mạng. Thiết lập vùng padding tránh text và Header đánh đè nhau hoàn hảo. Hiệu ứng *Glassmorphism* cho Navbar & Search Box.
   - **Categories Grid:** Thiết kế bố cục chuẩn 3x2, triệt tiêu không gian trống lỗi. Nâng cấp các emoji hạt đậu thành Premium Icon có mảng màu background viền tròn riêng, CSS Hover sinh động.
   - **Trust Badges & Footer:** Tối ưu hóa mảng "Tại sao chọn chúng tôi" & chân trang (Copyright thuộc về `anhdofficial`, địa chỉ liên hệ chuẩn hóa theo Bắc Từ Liêm, HN).
3. **Trang Chi tiết Tour (Detail Page):**
   - **Tab Navigation & Sticky Sidebar:** Chia nội dung tour thành Tab (Tổng quan, Lịch trình, Giá/Chính sách, FAQ) giúp UI không rối. Khung đặt vé sẽ auto-float bám sát theo chiều cuộn của chuột.
   - Form tính giá realtime đa kích thước viewport (Fix lỗi tràn mobile text).
   - **Hệ thống Fallback ẢNH:** Cài tự động event `onError` cho 100% hình ảnh trong dự án để nếu backend cung cấp ảnh 404 thì hiện ảnh placeholder thay thế, kiên quyết chống bể layout!
4. **Trang Chi tiết Booking & Review System:**
   - Hoàn thiện luồng kiểm soát Đánh giá. Nếu đơn đặt vé mang trạng thái `completed`, UI tự mở khóa form **Viết đánh giá Tour**.
   - Nếu User đã viết đánh giá -> Khóa Form, Hiển thị Đánh giá vĩnh viễn với nhãn trạng thái phê duyệt.

### B. Logic & API (Backend & Database):
1. **Cơ sở dữ liệu hoàn chỉnh:** Đã có đủ bảng: `Category, Tour, TourImage, TourSchedule, Booking, BookingPassenger, Payment, Promotion, Review, User`. Schema và foreign_key khớp khít.
2. **Seed Cứng:** Database được seed (Auto-generate) dữ liệu mẫu phong phú để phục vụ test UI.
3. **Model Association:** Đã khắc phục và gắn kết quan hệ 1-1 giữa `Booking` và `Review`, chặn đánh giá rác trùng lặp từ cả Backend (`review.controller.js`) và Frontend.
4. **API Controller:** Đủ khung RESTful CRUD cho Admin thao tác (get, getAll, toggleApprove, Cancel Booking, Update Status...).

---

## 3. NHỮNG HẠNG MỤC CHƯA HOÀN THIỆN (WIP)

1. **Thanh toán Online (Payment Gateways):**
   - Phương thức "vnpay/momo/bank" *MỚI CHỈ là Giao diện Dropdown thả xuống* và API fake `payment.controller.process`. 
   - **Chưa** đối soát SDK của VNPay hay Momo, chưa tạo URL Payment, chưa bắt Webhook (IPN) để kích hoạt thanh toán thật.
2. **Đăng ảnh thật của Admin (Upload Imgs):**
   - Admin site có tính năng quản lý Tour. Việc Upload Image hiện tại hoạt động dựa trên folder Server cấp thấp / Multer nhưng chưa đồng bộ với Cloud để Production.
3. **Hệ thống Profile cá nhân:** User chưa có trang Setting/Profile để Tự đổi ảnh bìa, mật khẩu cá nhân hay các thông số cá nhân sâu hơn (ngoại trừ tên / mk cơ bản).
4. **Tranh chấp Session / Race Condition (Tồn kho vé):**
   - Nếu 2 user click thanh toán mua 2 vé cuối cùng trong đúng 1 milisecond, DB có thể bị lỗ hổng cấp phát lố (Overbooking) vì chưa thiết lập Lock Database (Pessimistic Locking / Optimistic).

---

## 4. LỘ TRÌNH PHÁT TRIỂN / SẼ LÀM TRONG TƯƠNG LAI (TO-DO)

Khi giao lại cho AI khác lập trình, vui lòng ưu tiên các Task sau theo thứ tự:

- **[CẤP BÁCH] Tính hợp Cổng thanh toán:** Gắn ngàm MoMo Wallet API hoặc VNPay SDK, sau đó viết API Update ngược Trạng thái Booking thành `paid`.
- **[BẢO MẬT KHÁCH HÀNG] User Security & Password Reset:** Tính năng Quên mật khẩu gửi mã OTP/Token qua Email (Sử dụng Nodemailer).
- **[TỐI ƯU CMS] Rich-text Editor Mở rộng:** Gắn trình soạn thảo TinyMCE/Quill.js cho Admin quản lý phần "Chính sách, Lịch trình Day/Day" của tour được custom style mượt mà hơn text thuần túy.
- **[PRODUCTION CACHING] Cloudinary/AWS S3 / Redis:** 
  - Đẩy mọi Upload `TourImage` lên Cloudinary để tối ưu băng thông.
  - Setup Redis Cache cho `categoryApi` và thẻ Trang chủ vì những dữ liệu đó không thay đổi liên tục.
- **[SEO & DEPLOY] META Data:** Inject thẻ Header chuẩn SEO bằng React Helmet và đóng gói Deploy (Vercel Node/VPS Ubuntu Nginx).
