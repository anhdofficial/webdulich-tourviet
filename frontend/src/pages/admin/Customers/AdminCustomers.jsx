import React, { useState, useEffect, useCallback } from 'react';
import { userApi } from '../../../api';
import { formatDate } from '../../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminCustomers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({ page: 1, search: '', role: 'user' });
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    userApi.getAll({ ...filters, limit: 20 }).then(res => {
      setUsers(res.data?.users || []);
      setTotal(res.data?.total || 0);
      setTotalPages(res.data?.total_pages || 1);
    }).finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  const toggleActive = async (id) => {
    await userApi.toggleActive(id);
    toast.success('Cập nhật thành công!');
    load();
  };

  return (
    <div>
      <div className="admin-toolbar">
        <div className="admin-page-header">
          <h1>Quản lý Khách hàng</h1>
          <p>Tổng cộng {total} khách hàng</p>
        </div>
      </div>

      <div className="admin-filters" style={{ marginBottom: '1.25rem' }}>
        <input
          className="form-input"
          style={{ maxWidth: 300 }}
          placeholder="Tìm theo tên hoặc email..."
          value={filters.search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value, page: 1 }))}
        />
        <select className="form-select" style={{ width: 'auto' }} value={filters.role} onChange={e => setFilters(f => ({ ...f, role: e.target.value, page: 1 }))}>
          <option value="">Tất cả</option>
          <option value="user">Khách hàng</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Họ tên</th><th>Email</th><th>Điện thoại</th><th>Vai trò</th><th>Trạng thái</th><th>Ngày tham gia</th><th></th></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="8" style={{ textAlign: 'center', padding: '3rem' }}><div className="spinner" style={{ margin: '0 auto' }} /></td></tr>
            ) : users.map(u => (
              <tr key={u.id}>
                <td>#{u.id}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <strong style={{ fontSize: '0.9rem' }}>{u.name}</strong>
                  </div>
                </td>
                <td>{u.email}</td>
                <td>{u.phone || '—'}</td>
                <td><span className={`badge ${u.role === 'admin' ? 'badge-primary' : 'badge-gray'}`}>{u.role === 'admin' ? 'Admin' : 'Khách hàng'}</span></td>
                <td><span className={`badge ${u.is_active ? 'badge-success' : 'badge-danger'}`}>{u.is_active ? 'Hoạt động' : 'Bị khóa'}</span></td>
                <td>{formatDate(u.createdAt)}</td>
                <td>
                  <button className={`btn btn-sm ${u.is_active ? 'btn-danger' : 'btn-outline'}`} onClick={() => toggleActive(u.id)}>
                    {u.is_active ? 'Khóa' : 'Mở khóa'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {[...Array(totalPages)].map((_, i) => (
            <button key={i} className={`page-btn ${filters.page === i + 1 ? 'active' : ''}`} onClick={() => setFilters(f => ({ ...f, page: i + 1 }))}>
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
