import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Mật khẩu xác nhận không khớp!');
    if (form.password.length < 6) return toast.error('Mật khẩu phải có ít nhất 6 ký tự!');
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      toast.success('Đăng ký thành công! 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <img src="https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1400&auto=format&fit=crop" alt="bg" />
        <div className="auth-bg-overlay" />
        <div className="auth-bg-content">
          <h2>Tham Gia Cùng<br/>Hàng Nghìn Du Khách</h2>
          <p>Đăng ký để nhận ưu đãi độc quyền và đặt tour dễ dàng hơn</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-form-wrap">
          <Link to="/" className="auth-logo"><span>✈</span> TourViet</Link>
          <h1 className="auth-title">Tạo tài khoản</h1>
          <p className="auth-subtitle">Hành trình của bạn bắt đầu từ đây.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Họ và tên</label>
              <input className="form-input" type="text" placeholder="Nguyễn Văn A" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Số điện thoại</label>
              <input className="form-input" type="tel" placeholder="0901234567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Mật khẩu</label>
                <input className="form-input" type="password" placeholder="Ít nhất 6 ký tự" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Xác nhận mật khẩu</label>
                <input className="form-input" type="password" placeholder="Nhập lại" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required />
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Đang đăng ký...' : 'Đăng ký ngay'}
            </button>
          </form>
          <p className="auth-switch">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
        </div>
      </div>
    </div>
  );
}
