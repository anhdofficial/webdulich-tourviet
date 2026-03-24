import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { tourApi, bookingApi, promotionApi } from '../../../api';
import { formatCurrency, formatDate } from '../../../utils/helpers';
import TourCard from '../../../components/TourCard/TourCard';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import './TourDetail.css';

// Mock Data for Tabs
const ITINERARY = [
  { day: 1, title: 'Đón khách & Tham quan trung tâm', content: 'Xe và HDV đón khách tại điểm hẹn. Bắt đầu hành trình tham quan các danh thắng nổi tiếng...' },
  { day: 2, title: 'Khám phá thiên nhiên', content: 'Di chuyển đến khu bảo tồn, trải nghiệm trekking nhẹ nhàng và thưởng thức trưa giữa rừng núi...' },
  { day: 3, title: 'Tự do mua sắm & Tiễn khách', content: 'Tự do dạo phố, khám phá ẩm thực địa phương và mua đặc sản. Chiều xe đưa đoàn ra sân bay...' }
];
const FAQS = [
  { q: 'Tour này có bao gồm vé máy bay chưa?', a: 'Giá tour chưa bao gồm vé máy bay khứ hồi. Vui lòng liên hệ CSKH nếu bạn cần hỗ trợ đặt vé.' },
  { q: 'Quy định đối với trẻ em như thế nào?', a: 'Trẻ dưới 2 tuổi miễn phí (ngủ chung bố mẹ); Từ 2-11 tuổi tính 75% giá vé; Từ 12 tuổi trở lên tính như người lớn.' },
  { q: 'Tôi có thể hủy tour không?', a: 'Hủy trước 15 ngày: Hoàn 100%. Hủy từ 7-14 ngày: Phạt 50%. Hủy dưới 7 ngày: Không hoàn phí.' }
];

export default function TourDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [tour, setTour] = useState(null);
  const [relatedTours, setRelatedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  // Booking Form State
  const [scheduleId, setScheduleId] = useState('');
  const [numAdult, setNumAdult] = useState(1);
  const [numChild, setNumChild] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [promoData, setPromoData] = useState(null);
  const [contactInfo, setContactInfo] = useState({ name: '', email: '', phone: '', request: '' });
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    tourApi.getOne(id).then(res => {
      setTour(res.data);
      if (res.data?.schedules?.length > 0) setScheduleId(res.data.schedules[0].id);
      
      // Fetch related tours from same category
      if (res.data?.category_id) {
        tourApi.getAll({ category_id: res.data.category_id, limit: 3 }).then(r => {
          setRelatedTours(r.data?.tours?.filter(t => t.id !== res.data.id).slice(0, 3) || []);
        });
      }
    }).catch(err => {
      toast.error('Không tìm thấy tour');
      navigate('/tours');
    }).finally(() => setLoading(false));

    setTimeout(() => { // ensure user context is loaded
      if (user) setContactInfo(prev => ({ ...prev, name: user.name, email: user.email, phone: user.phone || '' }));
    }, 500);
  }, [id, navigate, user]);

  const selectedSchedule = tour?.schedules?.find(s => s.id == scheduleId);
  const basePriceAdult = selectedSchedule?.price_adult || tour?.price_adult || 0;
  const basePriceChild = selectedSchedule?.price_child || tour?.price_child || 0;
  
  // Realtime calculations
  const subtotal = (numAdult * basePriceAdult) + (numChild * basePriceChild);
  const discountAmount = promoData ? (promoData.promo.type === 'percent' ? Math.min((subtotal * promoData.promo.value / 100), promoData.promo.max_discount || Infinity) : Math.min(promoData.promo.value, subtotal)) : 0;
  const totalAmount = Math.max(0, subtotal - discountAmount);
  const remainingSlots = selectedSchedule ? selectedSchedule.available_slots - selectedSchedule.booked_slots : 0;

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) return;
    try {
      const res = await promotionApi.verify({ code: promoCode, amount: subtotal });
      setPromoData(res.data);
      toast.success('Áp dụng mã thành công!');
    } catch (err) {
      setPromoData(null);
      toast.error(err.message);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Vui lòng đăng nhập để tiến hành đặt chỗ');
      return navigate('/login');
    }
    if ((numAdult + numChild) > remainingSlots) {
      return toast.error(`Xin lỗi, chuyến này chỉ còn ${remainingSlots} chỗ trống.`);
    }

    setBookingLoading(true);
    try {
      const payload = {
        tour_id: tour.id,
        schedule_id: scheduleId,
        num_adult: numAdult,
        num_child: numChild,
        contact_name: contactInfo.name,
        contact_email: contactInfo.email,
        contact_phone: contactInfo.phone,
        special_request: contactInfo.request,
        promo_code: promoData ? promoCode : undefined
      };
      const res = await bookingApi.create(payload);
      toast.success('Đặt vé thành công!');
      navigate(`/bookings/${res.data.id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;
  if (!tour) return null;

  const allImages = [tour.cover_image, ...(tour.images || []).map(i => i.url)].filter(Boolean);

  return (
    <div className="tour-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Trang chủ</Link> / <Link to="/tours">Tours</Link> / <span className="text-truncate">{tour.name}</span>
        </div>

        {/* Gallery Grid Hero */}
        <div className="gallery-grid">
          <div className="gallery-main img-overlay" onClick={() => setActiveImg(0)}>
            <img src={allImages[0]} alt={tour.name} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200'; }} />
          </div>
          <div className="gallery-side">
            {allImages.slice(1, 4).map((img, i) => (
              <div key={i} className="gallery-side-item img-overlay" onClick={() => setActiveImg(i + 1)}>
                <img src={img} alt={`Gallery ${i+1}`} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600'; }} />
                {i === 2 && allImages.length > 4 && (
                  <div className="gallery-more-overlay">+{allImages.length - 4} ảnh</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Header Title */}
        <div className="tour-detail-header">
          <div className="header-meta">
            <span className="badge badge-primary">{tour.category?.name}</span>
            <div className="rating-box">
              <span className="stars">{'★'.repeat(tour.avg_rating || 0)}{'☆'.repeat(5 - (tour.avg_rating || 0))}</span>
              <span>{tour.total_reviews} đánh giá</span>
            </div>
          </div>
          <h1 className="tour-detail-title">{tour.name}</h1>
          <div className="tour-info-strip">
            <span>📍 <strong>Điểm đến:</strong> {tour.destination}</span>
            <span className="divider-v"></span>
            <span>⏱️ <strong>Thời gian:</strong> {tour.duration_days}N{tour.duration_nights}Đ</span>
            <span className="divider-v"></span>
            <span>👥 <strong>Khởi hành:</strong> Liên tục</span>
          </div>
        </div>

        {/* Layout Layout */}
        <div className="tour-detail-layout">
          {/* Main Content */}
          <div className="tour-content-main">
            {/* Tabs Header */}
            <div className="td-tabs">
              {[
                { id: 'overview', label: 'Tổng quan' },
                { id: 'itinerary', label: 'Lịch trình' },
                { id: 'policies', label: 'Chính sách & FAQ' },
                { id: 'reviews', label: `Đánh giá (${tour.total_reviews})` }
              ].map(t => (
                <button key={t.id} className={`td-tab-btn ${activeTab === t.id ? 'active' : ''}`} onClick={() => setActiveTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab: Overview */}
            {activeTab === 'overview' && (
              <div className="td-tab-pane fade-in">
                <div className="content-block">
                  <h3>Giới thiệu tour</h3>
                  <div className="desc-text" dangerouslySetInnerHTML={{ __html: tour.description.replace(/\n/g, '<br/>') }} />
                </div>
                
                {tour.highlights && (
                  <div className="content-block highlights-card">
                    <h3>🌟 Điểm nổi bật</h3>
                    <ul className="highlights-list">
                      {tour.highlights.split('|').map((h, i) => <li key={i}>{h.trim()}</li>)}
                    </ul>
                  </div>
                )}

                <div className="includes-excludes">
                  <div className="includes check-list">
                    <h3>✅ Bao gồm</h3>
                    <ul>
                      <li>Xe du lịch chờ đón đời mới</li>
                      <li>Khách sạn 3-4 sao tiêu chuẩn</li>
                      <li>Các bữa ăn theo lịch trình</li>
                      <li>Vé tham quan các điểm nổi bật</li>
                      <li>Bảo hiểm du lịch (lên đến 50M)</li>
                      <li>Hướng dẫn viên suốt tuyến</li>
                    </ul>
                  </div>
                  <div className="excludes check-list">
                    <h3>❌ Không bao gồm</h3>
                    <ul>
                      <li>VAT (Hóa đơn GTGT)</li>
                      <li>Vé máy bay/tàu/xe đến điểm đón</li>
                      <li>Chi phí cá nhân ngoài chương trình</li>
                      <li>Tiền TIP cho tài xế và HDV</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Itinerary */}
            {activeTab === 'itinerary' && (
              <div className="td-tab-pane fade-in">
                <div className="itinerary-timeline">
                  {ITINERARY.map(item => (
                    <div key={item.day} className="timeline-item">
                      <div className="timeline-marker">Ngày {item.day}</div>
                      <div className="timeline-content">
                        <h4>{item.title}</h4>
                        <p>{item.content}</p>
                      </div>
                    </div>
                  ))}
                  <div className="timeline-item">
                    <div className="timeline-marker bg-gray">Hoàn tất</div>
                    <div className="timeline-content text-muted">Kết thúc hành trình. Kính chúc Quý khách sức khỏe và hẹn gặp lại.</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Policies & FAQ */}
            {activeTab === 'policies' && (
              <div className="td-tab-pane fade-in">
                <div className="content-block bg-gray-50" style={{ padding: '2rem', borderRadius: '16px', marginBottom: '2.5rem' }}>
                  <h3>Lưu ý hành lý & Giấy tờ</h3>
                  <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
                    <li>Vui lòng mang theo CMND/CCCD hoặc Hộ chiếu còn hạn sử dụng.</li>
                    <li>Nên mang hành lý gọn nhẹ, quần áo phù hợp với thời tiết điểm đến.</li>
                    <li>Có mặt tại điểm hẹn đúng giờ (thường trước 15-30 phút).</li>
                  </ul>
                </div>

                <div className="content-block">
                  <h3>Các câu hỏi thường gặp (FAQ)</h3>
                  <div className="faq-list">
                    {FAQS.map((f, i) => (
                      <div key={i} className="faq-item">
                        <h4>Q: {f.q}</h4>
                        <p>A: {f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Reviews */}
            {activeTab === 'reviews' && (
              <div className="td-tab-pane fade-in">
                {tour.reviews?.length > 0 ? (
                  <div className="reviews-list">
                    {tour.reviews.map(r => (
                      <div key={r.id} className="review-card">
                        <div className="review-header">
                          <div className="r-user">
                            <div className="r-avatar">{r.user?.name?.charAt(0)}</div>
                            <div>
                              <strong>{r.user?.name}</strong>
                              <div className="r-date">{formatDate(r.createdAt)}</div>
                            </div>
                          </div>
                          <div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                        </div>
                        <h4 className="r-title">{r.title}</h4>
                        <p className="r-content">{r.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">⭐</div>
                    <h3>Chưa có đánh giá</h3>
                    <p>Hãy là người đầu tiên trải nghiệm và chia sẻ cảm nhận về tour này.</p>
                  </div>
                )}
              </div>
            )}
            
            {/* Divider below tabs content */}
            <div className="divider" style={{ margin: '4rem 0 3rem' }} />
            
            {/* Related Tours */}
            <div className="related-tours">
              <h2 className="section-title">Tour tương tự có thể bạn thích</h2>
              <div className="grid-3">
                {relatedTours.map(t => <TourCard key={t.id} tour={t} />)}
              </div>
            </div>
            
          </div>

          {/* Booking Sticky Sidebar */}
          <div className="tour-sidebar-col">
            <div className="booking-card-sticky">
              <div className="bc-price-head">
                <div className="price-label">Giá ưu đãi từ</div>
                <div className="price-amount">{formatCurrency(basePriceAdult)}<small>/khách</small></div>
              </div>

              <form onSubmit={handleBooking} className="bc-form">
                <div className="bc-group">
                  <label>Chọn Ngày Khởi Hành (*)</label>
                  <select className="form-select b-select" value={scheduleId} onChange={e => setScheduleId(e.target.value)} required>
                    {tour.schedules?.length === 0 && <option value="">Đang cập nhật lịch trình...</option>}
                    {tour.schedules?.map(s => {
                      const remain = s.available_slots - s.booked_slots;
                      return (
                        <option key={s.id} value={s.id} disabled={s.status !== 'available' || remain <= 0}>
                          {formatDate(s.departure_date)} ➡️ {formatDate(s.return_date)} 
                          {s.status === 'full' || remain <= 0 ? ' (Đã đủ số lượng)' : ` (Còn ${remain} slot)`}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="bc-guests">
                  <div className="bc-group">
                    <label>Người lớn</label>
                    <div className="number-spinner">
                      <button type="button" onClick={() => setNumAdult(Math.max(1, numAdult - 1))}>-</button>
                      <span>{numAdult}</span>
                      <button type="button" onClick={() => setNumAdult(numAdult + 1)}>+</button>
                    </div>
                  </div>
                  <div className="bc-group">
                    <label>Trẻ em (2-11T)</label>
                    <div className="number-spinner">
                      <button type="button" onClick={() => setNumChild(Math.max(0, numChild - 1))}>-</button>
                      <span>{numChild}</span>
                      <button type="button" onClick={() => setNumChild(numChild + 1)}>+</button>
                    </div>
                  </div>
                </div>

                <div className="bc-group">
                  <label>Thông Tin Trưởng Đoàn</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <input className="form-input" style={{ borderRadius: '8px' }} placeholder="Nguyễn Văn A" value={contactInfo.name} onChange={e => setContactInfo({...contactInfo, name: e.target.value})} required />
                    <input className="form-input" style={{ borderRadius: '8px' }} type="tel" placeholder="0901234567" value={contactInfo.phone} onChange={e => setContactInfo({...contactInfo, phone: e.target.value})} required />
                    <input className="form-input" style={{ borderRadius: '8px' }} type="email" placeholder="email@example.com" value={contactInfo.email} onChange={e => setContactInfo({...contactInfo, email: e.target.value})} required />
                  </div>
                </div>

                <div className="bc-group promo-group">
                  <label>Có mã giảm giá?</label>
                  <div className="promo-flex">
                    <input className="form-input" placeholder="Nhập mã (VD: SUMMER24)" value={promoCode} onChange={e => setPromoCode(e.target.value.toUpperCase())} />
                    <button type="button" className="btn btn-outline btn-sm apply-btn" onClick={handleApplyPromo}>Áp dụng</button>
                  </div>
                  {promoData && <div className="promo-success">✓ {promoData.promo.name} - Giảm {formatCurrency(discountAmount)}</div>}
                </div>

                <div className="bc-summary">
                  <div className="b-row"><span>Tạm tính</span> <span>{formatCurrency(subtotal)}</span></div>
                  {discountAmount > 0 && <div className="b-row discount"><span>Khuyến mãi</span> <span>-{formatCurrency(discountAmount)}</span></div>}
                  <div className="b-row total"><span>Tổng thanh toán</span> <span>{formatCurrency(totalAmount)}</span></div>
                </div>

                <button type="submit" className="btn btn-primary submit-btn pulse-anim" disabled={bookingLoading || !tour.schedules?.length || remainingSlots <= 0}>
                  {bookingLoading ? 'Đang đặt vé...' : 'YÊU CẦU ĐẶT VÉ'}
                </button>
                <div className="booking-promise">
                  <span>🛡️ Thanh toán bảo mật</span>
                  <span>✅ Miễn phí hủy trước 7 ngày</span>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Fullscreen Image Modal - very simple */}
      {activeImg >= 0 && allImages.length > 0 && (
         <div className="photo-modal" style={{ display: activeImg ? 'none' : 'none' }}></div> 
      )}

    </div>
  );
}
