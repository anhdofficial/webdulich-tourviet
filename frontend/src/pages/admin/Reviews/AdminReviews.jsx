import React, { useState, useEffect } from 'react';
import { reviewApi } from '../../../api';
import { formatDate } from '../../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    reviewApi.getAllAdmin().then(res => setReviews(res.data || [])).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const handleToggle = async (id) => {
    try {
      await reviewApi.toggleApprove(id);
      toast.success('Đã thay đổi trạng thái đánh giá');
      load();
    } catch (err) { toast.error(err.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa đánh giá này? Không thể hoàn tác.')) return;
    try {
      await reviewApi.remove(id);
      toast.success('Đã xóa đánh giá');
      load();
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div>
      <div className="admin-page-header" style={{ marginBottom: '2rem' }}>
        <h1>Quản lý Đánh giá</h1>
        <p>Kiểm duyệt và phản hồi đánh giá của khách hàng</p>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>KH</th><th>Đánh giá trên Tour</th><th>Sao & Nội dung</th><th>Ngày tạo</th><th>Trạng thái</th><th>Hành động</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '3rem' }}><div className="spinner" style={{ margin: '0 auto' }} /></td></tr>
            ) : reviews.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>Chưa có đánh giá nào</td></tr>
            ) : reviews.map(r => (
              <tr key={r.id}>
                <td style={{ fontWeight: 600 }}>{r.user?.name || 'Khách chưa rõ'}</td>
                <td style={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--primary)', cursor: 'pointer' }}>{r.tour?.name || 'Tour đã bị xóa'}</td>
                <td style={{ maxWidth: 300 }}>
                  <div style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '0.2rem' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                  <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '0.2rem' }}>{r.title}</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.content}</p>
                </td>
                <td>{formatDate(r.createdAt)}</td>
                <td>
                  <span className={`badge ${r.is_approved ? 'badge-success' : 'badge-warning'}`}>{r.is_approved ? 'Đã duyệt' : 'Đang ẩn'}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button className={`btn btn-sm ${r.is_approved ? 'btn-outline' : 'btn-primary'}`} onClick={() => handleToggle(r.id)}>{r.is_approved ? 'Ẩn' : 'Duyệt'}</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(r.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
