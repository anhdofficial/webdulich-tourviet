import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">✈</span>
              <span>TourViet</span>
            </Link>
            <p>Khám phá vẻ đẹp Việt Nam và thế giới cùng chúng tôi. Hành trình tuyệt vời bắt đầu từ đây.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="YouTube">▶️</a>
              <a href="#" aria-label="TikTok">🎵</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Về chúng tôi</h4>
            <ul>
              <li><Link to="/about">Giới thiệu</Link></li>
              <li><Link to="/tours">Tất cả tour</Link></li>
              <li><a href="#">Tin tức du lịch</a></li>
              <li><a href="#">Tuyển dụng</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hỗ trợ</h4>
            <ul>
              <li><a href="#">Câu hỏi thường gặp</a></li>
              <li><a href="#">Chính sách đặt tour</a></li>
              <li><a href="#">Điều khoản dịch vụ</a></li>
              <li><a href="#">Chính sách bảo mật</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Liên hệ</h4>
            <ul className="contact-list">
              <li>📍 Bắc Từ Liêm, Hà Nội</li>
              <li>📞 0965456280</li>
              <li>✉️ dovananh15042003@gmail.com</li>
              <li>🕐 8:00 - 22:00 (Thứ 2 - CN)</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} anhdofficial. Tất cả quyền được bảo lưu.</p>
          <p>Thiết kế bởi <strong>anhdofficial</strong> ❤️</p>
        </div>
      </div>
    </footer>
  );
}
