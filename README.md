# TourViet - Luxury Travel Booking Website

> **Website bán vé du lịch full-stack** được xây dựng với ReactJS, Node.js, Express và MySQL.  
> 🔗 **Live Repo:** [github.com/anhdofficial/webdulich-tourviet](https://github.com/anhdofficial/webdulich-tourviet)

---

## 🛠️ Công nghệ sử dụng

| Layer | Công nghệ |
|---|---|
| **Frontend** | ReactJS, Vite, Custom CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MySQL, Sequelize ORM |
| **Auth** | JWT (JSON Web Token) |
| **Deploy** | GitHub |

---

## 📌 Những gì đã làm trong dự án

- **Phân tích luồng người dùng** cho các chức năng chính: xem tour, tìm kiếm, đặt vé, quản lý đơn đặt và thanh toán.

- **Thiết kế và xây dựng giao diện** các trang trọng tâm theo hướng Luxury / hiện đại, dễ sử dụng, rõ hành vi thao tác (Hero banner, Tour Detail dạng Tab, Sticky Booking Sidebar, Admin Dashboard).

- **Tích hợp dữ liệu từ backend/API RESTful** để hiển thị nội dung động: danh sách tour, lịch khởi hành, thông tin đặt vé thay cho dữ liệu tĩnh.

- **Xử lý các tình huống phía client:** cập nhật số lượng khách, tính tổng tiền realtime, áp mã khuyến mãi, kiểm tra dữ liệu đầu vào trước khi thanh toán.

- **Xây dựng hệ thống đánh giá tour:** Khách hàng viết review sau khi hoàn thành chuyến đi, giới hạn 1 lần / 1 đơn, Admin phê duyệt trước khi hiển thị.

- **Hoàn thiện và kiểm tra khả năng hoạt động** trên nhiều trình duyệt và thiết bị (responsive mobile, tablet, desktop).

- **Triển khai mã nguồn lên GitHub** và theo dõi tính ổn định; áp dụng `.gitignore` bảo vệ thông tin môi trường (`.env`).

---

## 🚀 Cài đặt & Chạy dự án

### Yêu cầu
- Node.js v16+
- MySQL

### Các bước

```bash
# 1. Clone repo
git clone https://github.com/anhdofficial/webdulich-tourviet.git

# 2. Chạy Backend
cd backend
npm install
# Tạo file .env với thông tin DB của bạn (xem .env.example)
node server.js

# 3. Chạy Frontend
cd ../frontend
npm install
npm run dev
```

---

## 📁 Cấu trúc thư mục

```
webdulich-tourviet/
├── backend/          # Node.js + Express API server
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/      # Sequelize Models
│   │   ├── routes/
│   │   └── utils/
│   └── server.js
├── frontend/         # ReactJS + Vite
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── user/    # Trang khách hàng
│       │   └── admin/   # Trang quản trị
│       └── api/
├── PROJECT_SUMMARY.md   # Tóm tắt kỹ thuật chi tiết
└── README.md
```

---

## 📜 Bản quyền
&copy; 2026 **anhdofficial**. All rights reserved.
