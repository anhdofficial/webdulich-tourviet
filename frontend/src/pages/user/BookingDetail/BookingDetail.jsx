import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { bookingApi, paymentApi, reviewApi } from '../../../api';
import { formatCurrency, formatDate, getStatusClass, getStatusLabel } from '../../../utils/helpers';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import './BookingDetail.css';

export default function BookingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('vnpay');

  // Review states
  const [showReview, setShowReview] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, title: '', content: '' });
  const [reviewLoading, setReviewLoading] = useState(false);

  const load = () => {
    bookingApi.getOne(id).then(res => setBooking(res.data)).catch(err => toast.error(err.message)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [id]);

  const handlePayment = async () => {
    if (!window.confirm(`Xác nhận thanh toán ${formatCurrency(booking.total_amount)} qua ${paymentMethod.toUpperCase()}?`)) return;
    setPaymentLoading(true);
    try {
      await paymentApi.process({ booking_id: booking.id, method: paymentMethod, amount: booking.total_amount });
      toast.success('Thanh toán thành công!');
      load();
    } catch (err) {
      toast.error(err.message);
    } finally { setPaymentLoading(false); }
  };

  const handleCancel = async () => {
    const reason = window.prompt('Lý do hủy chuyến:');
    if (reason === null) return;
    setCancelLoading(true);
    try {
      await bookingApi.cancel(booking.id, { reason });
      toast.success('Đã hủy đơn đặt vé');
      load();
    } catch (err) {
      toast.error(err.message);
    } finally { setCancelLoading(false); }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      await reviewApi.create({ ...reviewData, tour_id: booking.tour.id, booking_id: booking.id });
      toast.success('Cảm ơn bạn! Đánh giá đã được gửi chờ duyệt.');
      setShowReview(false);
      load();
    } catch (err) {
      toast.error(err.message || 'Lỗi gửi đánh giá');
    } finally { setReviewLoading(false); }
  };

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;
  if (!booking) return <div className="empty-state"><h3>Không tìm thấy đơn đặt vé</h3><Link to="/my-bookings" className="btn btn-primary mt-4">Quay lại</Link></div>;

  const { tour, schedule } = booking;
  const isCancellable = booking.status === 'pending' || booking.status === 'confirmed';
  const isPayable = booking.status !== 'paid' && booking.status !== 'cancelled' && booking.status !== 'completed';

  return (
    <div className="booking-detail-page">
      <div className="container container-sm">
        <div className="breadcrumb">
          <Link to="/">Trang chủ</Link> / <Link to="/my-bookings">Đơn đặt của tôi</Link> / <span>#{booking.booking_code}</span>
        </div>

        <div className="booking-card main-card">
          <div className="booking-header-flex">
            <div>
              <p className="label-tag">Mã đơn: {booking.booking_code}</p>
              <h1 className="booking-title">Chi tiết đơn đặt vé</h1>
            </div>
            <span className={getStatusClass(booking.status)} style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
              {getStatusLabel(booking.status)}
            </span>
          </div>

          <div className="booking-grid">
            {/* Tour Info */}
            <div className="info-block tour-info-block">
              <h3>Thông tin chuyến đi</h3>
              <div className="b-tour-card">
                <img src={tour.cover_image?.startsWith('http') ? tour.cover_image : 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200'} alt={tour.name} className="b-tour-img" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200'; }} />
                <div className="b-tour-details">
                  <h4>{tour.name}</h4>
                  <p>📍 {tour.destination}</p>
                  <p>📅 {formatDate(schedule?.departure_date)} - {formatDate(schedule?.return_date)}</p>
                  <p>👥 {booking.num_adult} Người lớn, {booking.num_child} Trẻ em</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="info-block">
              <h3>Thông tin liên hệ</h3>
              <ul className="info-list">
                <li><span>Họ tên:</span> <strong>{booking.contact_name}</strong></li>
                <li><span>Điện thoại:</span> <strong>{booking.contact_phone}</strong></li>
                <li><span>Email:</span> <strong>{booking.contact_email}</strong></li>
                {booking.special_request && <li><span>Ghi chú:</span> <em style={{ color: 'var(--text-muted)' }}>{booking.special_request}</em></li>}
              </ul>
            </div>
          </div>

          <div className="divider" />

          {/* Payment Info */}
          <div className="payment-summary">
            <h3>Chi tiết thanh toán</h3>
            <div className="price-row"><span>Tạm tính (Người lớn/Trẻ em)</span> <span>{formatCurrency(booking.subtotal)}</span></div>
            {booking.discount_amount > 0 && <div className="price-row discount"><span>Giảm giá ({booking.promotion?.code})</span> <span>-{formatCurrency(booking.discount_amount)}</span></div>}
            <div className="price-row total"><span>Tổng cộng</span> <span className="text-primary">{formatCurrency(booking.total_amount)}</span></div>
            
            {booking.payment && (
              <div className="payment-success-info">
                <p>✅ Đã thanh toán {formatCurrency(booking.payment.amount)} qua {booking.payment.method.toUpperCase()}</p>
                <p>Mã GD: {booking.payment.transaction_id} lúc {formatDate(booking.payment.paid_at)}</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="booking-actions">
            {isCancellable && (
              <button className="btn btn-outline btn-danger" onClick={handleCancel} disabled={cancelLoading}>
                {cancelLoading ? 'Đang hủy...' : 'Hủy đơn đặt'}
              </button>
            )}

            {isPayable && (
              <div className="payment-action-box">
                <select className="form-select" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} style={{ width: 'auto' }}>
                  <option value="vnpay">Thanh toán VNPAY</option>
                  <option value="momo">Ví MoMo</option>
                  <option value="bank">Chuyển khoản</option>
                </select>
                <button className="btn btn-primary" onClick={handlePayment} disabled={paymentLoading}>
                  {paymentLoading ? 'Đang xử lý...' : `Thanh toán ${formatCurrency(booking.total_amount)}`}
                </button>
              </div>
            )}

            {booking.status === 'completed' && !booking.review && (
              <button className="btn btn-outline" onClick={() => setShowReview(!showReview)}>
                {showReview ? 'Đóng đánh giá' : '🌟 Viết đánh giá tour'}
              </button>
            )}
          </div>

          {/* Review Form Area */}
          {booking.review ? (
            <div className="info-block" style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8fdf9', borderRadius: '12px', border: '1px solid #cce8d6' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontFamily: '"Playfair Display", serif', color: 'var(--primary)' }}>Đánh giá của bạn</h3>
              <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.75rem', fontSize: '1.1rem' }}>
                {'⭐'.repeat(booking.review.rating)}
              </div>
              <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text)' }}>{booking.review.title}</h4>
              <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.6 }}>{booking.review.content}</p>
              {!booking.review.is_approved && (
                <span style={{ display: 'inline-block', marginTop: '1rem', padding: '0.25rem 0.5rem', background: '#fff3cd', color: '#856404', fontSize: '0.85rem', borderRadius: '4px' }}>
                  ⏳ Đang chờ quản trị viên duyệt
                </span>
              )}
            </div>
          ) : showReview && (
            <div className="info-block" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(13,92,99,0.03)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontFamily: '"Playfair Display", serif', color: 'var(--primary)' }}>Đánh giá chuyến đi của bạn</h3>
              <form onSubmit={submitReview} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text)' }}>Đánh giá (Sao)</label>
                  <select className="form-select" value={reviewData.rating} onChange={e => setReviewData({...reviewData, rating: Number(e.target.value)})}>
                    <option value={5}>⭐⭐⭐⭐⭐ Tuyệt vời</option>
                    <option value={4}>⭐⭐⭐⭐ Rất tốt</option>
                    <option value={3}>⭐⭐⭐ Trung bình</option>
                    <option value={2}>⭐⭐ Kém</option>
                    <option value={1}>⭐ Rất tệ</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text)' }}>Tiêu đề</label>
                  <input className="form-input" required placeholder="Tóm tắt cảm nhận của bạn... (VD: Chuyến đi tuyệt vời)" value={reviewData.title} onChange={e => setReviewData({...reviewData, title: e.target.value})} style={{ borderRadius: '8px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text)' }}>Nội dung chi tiết</label>
                  <textarea className="form-input" required rows="4" placeholder="Chia sẻ thêm về trải nghiệm Tour, hướng dẫn viên, đồ ăn..." value={reviewData.content} onChange={e => setReviewData({...reviewData, content: e.target.value})} style={{ borderRadius: '8px', resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={reviewLoading} style={{ alignSelf: 'flex-start', padding: '0.75rem 2rem', borderRadius: '8px' }}>
                  {reviewLoading ? 'Đang gửi...' : 'Gửi đánh giá'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
