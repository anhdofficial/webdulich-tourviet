import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">✈</span>
          <span className="logo-text">TourViet</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Trang chủ</NavLink>
          <NavLink to="/tours" className="nav-link" onClick={() => setMenuOpen(false)}>Khám phá</NavLink>
          <NavLink to="/tours?featured=true" className="nav-link" onClick={() => setMenuOpen(false)}>Tour Hot</NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>Về chúng tôi</NavLink>
        </div>

        <div className="navbar-right">
          {user ? (
            <div className="user-dropdown" ref={dropRef}>
              <button className="user-btn" onClick={() => setDropOpen(!dropOpen)}>
                <div className="user-avatar">
                  {user.avatar ? <img src={user.avatar} alt={user.name} /> : user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="user-name hide-mobile">{user.name.split(' ').slice(-1)[0]}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              {dropOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropOpen(false)}>👤 Hồ sơ cá nhân</Link>
                  <Link to="/my-bookings" className="dropdown-item" onClick={() => setDropOpen(false)}>🎫 Đơn đặt của tôi</Link>
                  {isAdmin && <Link to="/admin" className="dropdown-item admin-link" onClick={() => setDropOpen(false)}>⚙️ Quản trị</Link>}
                  <div className="dropdown-divider"/>
                  <button className="dropdown-item danger" onClick={logout}>🚪 Đăng xuất</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-btns">
              <Link to="/login" className="btn btn-outline btn-sm">Đăng nhập</Link>
              <Link to="/register" className="btn btn-primary btn-sm hide-mobile">Đăng ký</Link>
            </div>
          )}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
            <span/><span/><span/>
          </button>
        </div>
      </div>
    </nav>
  );
}
