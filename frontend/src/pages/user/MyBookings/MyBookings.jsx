import React, { useState, useEffect } from 'react';
import { bookingApi } from '../../../api';
import { formatCurrency, formatDate, getStatusClass, getStatusLabel } from '../../../utils/helpers';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import './MyBookings.css';

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  const load = () => {
    setLoading(true);
    bookingApi.getMyBookings({ status }).then(r => setBookings(r.data?.bookings || [])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [status]);

  if (!user) return <div className="container" style={{ padding: '8rem 1.5rem' }}><p>Vui lòng <Link to="/login">đăng nhập</Link> để xem đơn đặt.</p></div>;

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="my-bookings-header">
          <h1>Đơn đặt của tôi</h1>
          <p>Lịch sử và trạng thái tất cả đơn đặt vé</p>
        </div>

        <div className="status-filter-tabs">
          {[{v: '', l: 'Tất cả'}, {v: 'pending', l: 'Chờ xác nhận'}, {v: 'confirmed', l: 'Đã xác nhận'}, {v: 'paid', l: 'Đã thanh toán'}, {v: 'cancelled', l: 'Đã hủy'}, {v: 'completed', l: 'Hoàn thành'}].map(t => (
            <button key={t.v} className={status === t.v ? 'active' : ''} onClick={() => setStatus(t.v)}>{t.l}</button>
          ))}
        </div>

        {loading ? (
          <div className="loading-page"><div className="spinner" /></div>
        ) : bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🎫</div>
            <h3>Chưa có đơn đặt nào</h3>
            <p>Hãy khám phá và đặt tour ngay!</p>
            <Link to="/tours" className="btn btn-primary" style={{ marginTop: '1rem' }}>Xem các tour</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map(b => (
              <div key={b.id} className="booking-item">
                <div className="booking-tour-img">
                  <img src={b.tour?.cover_image?.startsWith('http') ? b.tour.cover_image : 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200'} alt={b.tour?.name} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200'; }} />
                </div>
                <div className="booking-info">
                  <div className="booking-tour-name">{b.tour?.name || '—'}</div>
                  <div className="booking-meta">
                    <span>📍 {b.tour?.destination}</span>
                    <span>📅 Ngày đi: {formatDate(b.schedule?.departure_date)}</span>
                    <span>👥 {b.num_adult} người lớn{b.num_child ? `, ${b.num_child} trẻ em` : ''}</span>
                  </div>
                  <div className="booking-code">Mã đơn: <strong>{b.booking_code}</strong></div>
                </div>
                <div className="booking-right">
                  <span className={getStatusClass(b.status)}>{getStatusLabel(b.status)}</span>
                  <div className="booking-total">{formatCurrency(b.total_amount)}</div>
                  <div className="booking-date">{formatDate(b.createdAt)}</div>
                  <Link to={`/bookings/${b.id}`} className="btn btn-outline btn-sm">Chi tiết</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
