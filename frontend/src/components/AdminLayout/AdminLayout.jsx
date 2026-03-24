import React, { useState } from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminLayout.css';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { to: '/admin/tours', label: 'Quản lý Tour', icon: '🗺️' },
  { to: '/admin/bookings', label: 'Quản lý Đơn', icon: '🎫' },
  { to: '/admin/customers', label: 'Khách hàng', icon: '👥' },
  { to: '/admin/promotions', label: 'Khuyến mãi', icon: '🎁' },
  { to: '/admin/reviews', label: 'Đánh giá', icon: '⭐' },
];

export default function AdminLayout() {
  const { user, isAdmin, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return <Navigate to="/login" />;
  if (!isAdmin) return <Navigate to="/" />;

  return (
    <div className={`admin-layout ${collapsed ? 'collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="admin-logo">
            <span className="logo-icon">✈</span>
            {!collapsed && <span className="logo-text">TourViet</span>}
          </div>
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? '→' : '←'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV.map(item => (
            <NavLink key={item.to} to={item.to} end={item.end} className="sidebar-link">
              <span className="sidebar-icon">{item.icon}</span>
              {!collapsed && <span className="sidebar-label">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="admin-user">
            <div className="admin-avatar">{user.name?.charAt(0).toUpperCase()}</div>
            {!collapsed && (
              <div className="admin-info">
                <strong>{user.name}</strong>
                <span>Administrator</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button className="sidebar-logout" onClick={logout}>🚪 Đăng xuất</button>
          )}
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        <header className="admin-header">
          <div className="admin-breadcrumb">Admin Panel</div>
          <div className="admin-header-actions">
            <a href="/" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">🌐 Xem website</a>
          </div>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
