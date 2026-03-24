import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(form);
      toast.success('Đăng nhập thành công! Chào mừng trở lại 👋');
      navigate(res.data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      toast.error(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1400&auto=format&fit=crop" alt="bg" />
        <div className="auth-bg-overlay" />
        <div className="auth-bg-content">
          <h2>Hành Trình Của Bạn<br/>Bắt Đầu Tại Đây</h2>
          <p>Khám phá hơn 200+ tour du lịch tuyệt vời trên khắp Việt Nam và thế giới</p>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-wrap">
          <Link to="/" className="auth-logo">
            <span>✈</span> TourViet
          </Link>
          <h1 className="auth-title">Đăng nhập</h1>
          <p className="auth-subtitle">Chào mừng trở lại! Đăng nhập để khám phá hành trình mới.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Mật khẩu</label>
              <input className="form-input" type="password" placeholder="Nhập mật khẩu" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>

          <div className="auth-demo">
            <p>Tài khoản demo:</p>
            <button className="demo-btn" onClick={() => setForm({ email: 'admin@webdulich.vn', password: 'admin123' })}>👤 Admin</button>
            <button className="demo-btn" onClick={() => setForm({ email: 'user@webdulich.vn', password: 'user123' })}>👥 User</button>
          </div>

          <p className="auth-switch">Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link></p>
        </div>
      </div>
    </div>
  );
}
