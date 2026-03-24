import React, { useState, useEffect } from 'react';
import { dashboardApi } from '../../../api';
import { formatCurrency, formatDate, getStatusClass, getStatusLabel } from '../../../utils/helpers';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [topTours, setTopTours] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [revPeriod, setRevPeriod] = useState('month');

  useEffect(() => {
    Promise.all([
      dashboardApi.getStats(),
      dashboardApi.getRevenue({ period: revPeriod }),
      dashboardApi.getTopTours(),
      dashboardApi.getRecentBookings()
    ]).then(([s, r, t, b]) => {
      setStats(s.data);
      setRevenue(r.data || []);
      setTopTours(t.data || []);
      setRecentBookings(b.data || []);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    dashboardApi.getRevenue({ period: revPeriod }).then(r => setRevenue(r.data || []));
  }, [revPeriod]);

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;

  const STAT_CARDS = [
    { label: 'Tổng đơn đặt', value: stats?.total_bookings, icon: '🎫', color: '#0D5C63', sub: `+${stats?.month_bookings} tháng này` },
    { label: 'Doanh thu tháng', value: formatCurrency(stats?.month_revenue), icon: '💰', color: '#E8A838', sub: `Tổng: ${formatCurrency(stats?.total_revenue)}` },
    { label: 'Khách hàng', value: stats?.total_users, icon: '👥', color: '#7c3aed', sub: 'Tài khoản hoạt động' },
    { label: 'Tour đang mở', value: stats?.total_tours, icon: '🗺️', color: '#059669', sub: `${stats?.pending_bookings} đơn chờ xác nhận` },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Tổng quan hoạt động website</p>
      </div>

      {/* Stat Cards */}
      <div className="stat-cards">
        {STAT_CARDS.map((card, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-icon" style={{ background: card.color + '20', color: card.color }}>{card.icon}</div>
            <div className="stat-card-info">
              <div className="stat-card-value">{card.value ?? '—'}</div>
              <div className="stat-card-label">{card.label}</div>
              <div className="stat-card-sub">{card.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="dashboard-row">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>Doanh thu</h3>
              <p>Biểu đồ doanh thu theo thời gian</p>
            </div>
            <div className="period-tabs">
              <button className={revPeriod === 'month' ? 'active' : ''} onClick={() => setRevPeriod('month')}>Theo tháng</button>
              <button className={revPeriod === 'week' ? 'active' : ''} onClick={() => setRevPeriod('week')}>Theo tuần</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenue} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="period" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `${(v/1000000).toFixed(0)}M`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Area type="monotone" dataKey="revenue" stroke="#0D5C63" fill="rgba(13,92,99,0.1)" strokeWidth={2} dot={{ r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="top-tours-card">
          <h3>Tour bán chạy</h3>
          <div className="top-tours-list">
            {topTours.slice(0, 5).map((tour, i) => (
              <div key={tour.id} className="top-tour-item">
                <span className="top-tour-rank">#{i + 1}</span>
                <div className="top-tour-img">
                  <img src={tour.cover_image?.startsWith('http') ? tour.cover_image : 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=100'} alt={tour.name} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=100'; }} />
                </div>
                <div className="top-tour-info">
                  <div className="top-tour-name">{tour.name}</div>
                  <div className="top-tour-dest">{tour.destination}</div>
                </div>
                <div className="top-tour-bookings">{tour.total_bookings} vé</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="recent-bookings-card">
        <div className="chart-header">
          <h3>Đơn đặt gần đây</h3>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tour</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.length === 0 ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>Chưa có đơn đặt</td></tr>
              ) : recentBookings.map(b => (
                <tr key={b.id}>
                  <td><strong style={{ color: 'var(--primary)' }}>{b.booking_code}</strong></td>
                  <td>{b.user?.name || b.contact_name}</td>
                  <td>{b.tour?.name}</td>
                  <td><strong>{formatCurrency(b.total_amount)}</strong></td>
                  <td><span className={getStatusClass(b.status)}>{getStatusLabel(b.status)}</span></td>
                  <td>{formatDate(b.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
