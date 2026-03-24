import React, { useState, useEffect, useCallback } from 'react';
import { bookingApi } from '../../../api';
import { formatCurrency, formatDate, getStatusClass, getStatusLabel } from '../../../utils/helpers';
import toast from 'react-hot-toast';

const STATUSES = ['pending','confirmed','paid','cancelled','completed'];

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ page: 1, status: '', search: '' });

  const load = useCallback(() => {
    setLoading(true);
    bookingApi.getAllAdmin({ ...filters, limit: 20 }).then(res => {
      setBookings(res.data?.bookings || []);
      setTotal(res.data?.total || 0);
      setTotalPages(res.data?.total_pages || 1);
    }).finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  const handleStatus = async (id, status) => {
    try {
      await bookingApi.updateStatus(id, { status });
      toast.success('Cập nhật trạng thái thành công');
      load();
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Quản lý đơn đặt</h1>
        <p>Xem và quản lý tất cả đơn đặt vé</p>
      </div>

      {/* Filters */}
      <div className="admin-filters">
        <div className="filter-tabs">
          <button className={!filters.status ? 'active' : ''} onClick={() => setFilters(f => ({ ...f, status: '', page: 1 }))}>Tất cả ({total})</button>
          {STATUSES.map(s => (
            <button key={s} className={filters.status === s ? 'active' : ''} onClick={() => setFilters(f => ({ ...f, status: s, page: 1 }))}>
              {getStatusLabel(s)}
            </button>
          ))}
        </div>
        <input
          className="form-input"
          style={{ maxWidth: 280 }}
          placeholder="Tìm theo mã, tên, SĐT..."
          value={filters.search}
          onChange={(e) => setFilters(f => ({ ...f, search: e.target.value, page: 1 }))}
        />
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Tour</th>
              <th>Ngày đi</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Ngày đặt</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="8" style={{ textAlign: 'center', padding: '3rem' }}><div className="spinner" style={{ margin: '0 auto' }} /></td></tr>
            ) : bookings.length === 0 ? (
              <tr><td colSpan="8" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>Không có đơn đặt nào</td></tr>
            ) : bookings.map(b => (
              <tr key={b.id}>
                <td><strong style={{ color: 'var(--primary)' }}>{b.booking_code}</strong></td>
                <td>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{b.user?.name || b.contact_name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.user?.email}</div>
                </td>
                <td style={{ maxWidth: 180 }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.tour?.name}</div>
                </td>
                <td>{formatDate(b.schedule?.departure_date)}</td>
                <td><strong>{formatCurrency(b.total_amount)}</strong></td>
                <td>
                  <select className="status-select" value={b.status} onChange={(e) => handleStatus(b.id, e.target.value)}>
                    {STATUSES.map(s => <option key={s} value={s}>{getStatusLabel(s)}</option>)}
                  </select>
                </td>
                <td>{formatDate(b.createdAt)}</td>
                <td>
                  <button className="btn btn-outline btn-sm" onClick={() => window.open(`/bookings/${b.id}`)}>Chi tiết</button>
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
