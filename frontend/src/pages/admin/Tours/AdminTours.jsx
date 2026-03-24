import React, { useState, useEffect, useCallback } from 'react';
import { tourApi, categoryApi } from '../../../api';
import { formatCurrency, formatDate } from '../../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminTours() {
  const [tours, setTours] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({ page: 1, search: '', category_id: '' });
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    tourApi.getAllAdmin({ ...filters, limit: 10 }).then(res => {
      setTours(res.data?.tours || []);
      setTotal(res.data?.total || 0);
      setTotalPages(res.data?.total_pages || 1);
    }).finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { load(); categoryApi.getAll().then(res => setCategories(res.data)); }, [load]);

  const handleDelete = async (id) => {
    if (!window.confirm('Chắc chắn muốn xóa tour này?')) return;
    try {
      await tourApi.remove(id);
      toast.success('Xóa tour thành công!');
      load();
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div>
      <div className="admin-toolbar">
        <div className="admin-page-header">
          <h1>Quản lý Tour</h1>
          <p>Danh sách {total} tour đang hoạt động</p>
        </div>
        <button className="btn btn-primary" onClick={() => toast('Tính năng Thêm/Sửa chi tiết sẽ cập nhật sau!')}>
          + Thêm tour mới
        </button>
      </div>

      <div className="admin-filters">
        <input className="form-input" style={{ maxWidth: 300 }} placeholder="Tìm tên tour, địa điểm..." value={filters.search} onChange={e => setFilters(f => ({ ...f, search: e.target.value, page: 1 }))} />
        <select className="form-select" style={{ width: 'auto' }} value={filters.category_id} onChange={e => setFilters(f => ({ ...f, category_id: e.target.value, page: 1 }))}>
          <option value="">Tất cả danh mục</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
        </select>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Hình ảnh</th><th>Tên tour</th><th>Đánh giá</th><th>Giá cơ bản</th><th>Luôn nổi bật</th><th>Trạng thái</th><th>Hành động</th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}><div className="spinner" style={{ margin: '0 auto' }} /></td></tr>
            ) : tours.map(t => (
              <tr key={t.id}>
                <td><img src={t.cover_image?.startsWith('http') ? t.cover_image : 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200'} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200'; }} alt="" style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 6 }} /></td>
                <td style={{ maxWidth: 250 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>📍 {t.destination} | ⏱️ {t.duration_days}N{t.duration_nights}Đ</div>
                </td>
                <td><span style={{ color: '#fbbf24', fontWeight: 700 }}>★ {t.avg_rating}</span> ({t.total_reviews})</td>
                <td><strong>{formatCurrency(t.price_adult)}</strong></td>
                <td><span className={`badge ${t.is_featured ? 'badge-primary' : 'badge-gray'}`}>{t.is_featured ? 'Nổi bật' : 'Bình thường'}</span></td>
                <td><span className={`badge ${t.status === 'active' ? 'badge-success' : 'badge-danger'}`}>{t.status === 'active' ? 'Hoạt động' : 'Đã ẩn'}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => window.open(`/tours/${t.slug || t.id}`)}>Xem</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {[...Array(totalPages)].map((_, i) => (
            <button key={i} className={`page-btn ${filters.page === i + 1 ? 'active' : ''}`} onClick={() => setFilters(f => ({ ...f, page: i + 1 }))}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}
