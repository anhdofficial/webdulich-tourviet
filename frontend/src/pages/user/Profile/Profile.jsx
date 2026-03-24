import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { authApi } from '../../../api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [passForm, setPassForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  if (!user) return <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>Vui lòng đăng nhập</div>;

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authApi.updateProfile({ name: form.name, phone: form.phone });
      updateUser(res.data);
      toast.success('Cập nhật thông tin thành công!');
    } catch (err) { toast.error(err.message); }
    finally { setLoading(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) return toast.error('Mật khẩu xác nhận không khớp');
    setLoading(true);
    try {
      await authApi.changePassword({ old_password: passForm.oldPassword, new_password: passForm.newPassword });
      toast.success('Đổi mật khẩu thành công!');
      setPassForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ paddingTop: '6rem', paddingBottom: '4rem', background: 'var(--bg)', minHeight: '100vh' }}>
      <div className="container container-sm">
        <h1 style={{ fontSize: '2rem', marginBottom: '2rem', fontFamily: "'Playfair Display', serif" }}>Hồ sơ cá nhân</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>Thông tin tài khoản</h2>
            <form onSubmit={handleUpdateProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Họ và tên</label>
                  <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Số điện thoại</label>
                  <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" value={form.email} disabled style={{ background: 'var(--border-light)', cursor: 'not-allowed' }} />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>* Không thể thay đổi email đã đăng ký</p>
              </div>
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }} disabled={loading}>
                Cập nhật thông tin
              </button>
            </form>
          </div>

          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)', color: 'var(--accent)' }}>Đổi mật khẩu</h2>
            <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Mật khẩu hiện tại</label>
                <input className="form-input" type="password" value={passForm.oldPassword} onChange={e => setPassForm({...passForm, oldPassword: e.target.value})} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Mật khẩu mới</label>
                  <input className="form-input" type="password" value={passForm.newPassword} onChange={e => setPassForm({...passForm, newPassword: e.target.value})} required minLength={6} placeholder="Ít nhất 6 ký tự" />
                </div>
                <div className="form-group">
                  <label className="form-label">Xác nhận mật khẩu mới</label>
                  <input className="form-input" type="password" value={passForm.confirmPassword} onChange={e => setPassForm({...passForm, confirmPassword: e.target.value})} required minLength={6} />
                </div>
              </div>
              <button type="submit" className="btn btn-outline" style={{ alignSelf: 'flex-start', marginTop: '1rem' }} disabled={loading}>
                Lưu mật khẩu mới
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
