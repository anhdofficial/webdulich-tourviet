import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// Layouts
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import AdminLayout from './components/AdminLayout/AdminLayout';

// User Pages
import Home from './pages/user/Home/Home';
import Tours from './pages/user/Tours/Tours';
import TourDetail from './pages/user/TourDetail/TourDetail';
import Login from './pages/user/Auth/Login';
import Register from './pages/user/Auth/Register';
import MyBookings from './pages/user/MyBookings/MyBookings';
import BookingDetail from './pages/user/BookingDetail/BookingDetail';
import Profile from './pages/user/Profile/Profile';
import About from './pages/user/About/About';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard/AdminDashboard';
import AdminTours from './pages/admin/Tours/AdminTours';
import AdminBookings from './pages/admin/Bookings/AdminBookings';
import AdminCustomers from './pages/admin/Customers/AdminCustomers';
import AdminPromotions from './pages/admin/Promotions/AdminPromotions';
import AdminReviews from './pages/admin/Reviews/AdminReviews';

// Shared admin CSS
import './pages/admin/admin.css';

// Main user layout wrapper
function UserLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.9rem',
              borderRadius: '12px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            }
          }}
        />
        <Routes>
          {/* User Routes */}
          <Route element={<UserLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/tours/:id" element={<TourDetail />} />
            <Route path="/bookings/:id" element={<BookingDetail />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
          </Route>

          {/* Auth Routes (no navbar/footer) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="tours" element={<AdminTours />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="promotions" element={<AdminPromotions />} />
            <Route path="reviews" element={<AdminReviews />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '8rem 2rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>✈️</div>
              <h1 style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>404</h1>
              <h2>Trang không tồn tại</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Trang bạn tìm kiếm không tồn tại hoặc đã bị xóa.</p>
              <a href="/" className="btn btn-primary">Về trang chủ</a>
            </div>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
