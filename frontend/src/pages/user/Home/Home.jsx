import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { tourApi, categoryApi } from '../../../api';
import TourCard from '../../../components/TourCard/TourCard';
import './Home.css';

const HERO_IMGS = [
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1920&q=80', // Ha Long
  'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1920&q=80', // Beach
  'https://images.unsplash.com/photo-1540611025311-01df3cef54b5?w=1920&q=80'  // Hoi An
];

export default function Home() {
  const navigate = useNavigate();
  const [heroImgIdx, setHeroImgIdx] = useState(0);
  const [categories, setCategories] = useState([]);
  const [featuredTours, setFeaturedTours] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setHeroImgIdx(i => (i + 1) % HERO_IMGS.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    categoryApi.getAll().then(res => setCategories(res.data));
    tourApi.getAll({ is_featured: true, limit: 6 }).then(res => setFeaturedTours(res.data?.tours || []));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/tours?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero">
        {HERO_IMGS.map((img, i) => (
          <div key={i} className={`hero-bg ${i === heroImgIdx ? 'active' : ''}`} style={{ backgroundImage: `url(${img})` }} />
        ))}
        <div className="hero-overlay" />
        
        <div className="container hero-content">
          <div className="hero-badge"> Khám phá thế giới</div>
          <h1 className="hero-title">
            Hành Trình Tuyệt Vời<br />
            <span className="text-gradient">Bắt Đầu Từ Đây</span>
          </h1>
          <p className="hero-desc">Hơn 200+ tour được tuyển chọn kỹ lưỡng. Đặt vé nhanh, thông tin chi tiết minh bạch, và đội ngũ hỗ trợ nhiệt tình đồng hành cùng bạn trên mọi nẻo đường.</p>

          <form className="hero-search-box" onSubmit={handleSearch}>
            <div className="search-input-wrap">
              <span className="search-icon">📍</span>
              <input
                type="text"
                placeholder="Bạn muốn đi đâu? (Đà Nẵng, Phú Quốc...)"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary search-btn">Khám phá ngay</button>
          </form>

          <div className="hero-stats">
            <div className="stat-item">
              <h3>200+</h3>
              <span>Tours Hấp Dẫn</span>
            </div>
            <div className="stat-item">
              <h3>50K+</h3>
              <span>Lượt Đặt Vé</span>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <span>Khách Tiết Kiệm Hơn</span>
            </div>
            <div className="stat-item">
              <h3>4.9★</h3>
              <span>Đánh Giá Hài Lòng</span>
            </div>
          </div>
        </div>

        <div className="hero-scroll-down">↓</div>
      </div>

      {/* Trust Badges Section */}
      <div className="trust-section">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-box">
              <div className="trust-icon">🛡️</div>
              <div className="trust-info">
                <h4>Uy tín hàng đầu</h4>
                <p>Top 10 đại lý phân phối du lịch VN</p>
              </div>
            </div>
            <div className="trust-box">
              <div className="trust-icon">💲</div>
              <div className="trust-info">
                <h4>Giá tốt nhất</h4>
                <p>Nhiều khuyến mãi cập nhật mỗi giờ</p>
              </div>
            </div>
            <div className="trust-box">
              <div className="trust-icon">🎧</div>
              <div className="trust-info">
                <h4>Hỗ trợ 24/7</h4>
                <p>Giải đáp mọi thắc mắc hành trình</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="section category-section">
        <div className="container">
          <div className="section-header center">
            <span className="label-tag"> DANH MỤC TOUR</span>
            <h2 className="section-title">Khám phá theo chủ đề</h2>
          </div>
          
          <div className="category-grid">
            {categories.map(c => (
              <Link to={`/tours?category=${c.id}`} key={c.id} className="category-card card">
                <div className="cat-icon">{c.icon || '✈️'}</div>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <div className="cat-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Tours Section */}
      <div className="section bg-light">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="label-tag"> TOUR NỔI BẬT</span>
              <h2 className="section-title" style={{ margin: 0 }}>Lựa chọn hàng đầu</h2>
            </div>
            <Link to="/tours" className="btn btn-outline">Xem tất cả tour →</Link>
          </div>

          {featuredTours.length > 0 ? (
            <div className="grid-3">
              {featuredTours.map(t => <TourCard key={t.id} tour={t} />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Đang tải tour nổi bật...</div>
          )}
        </div>
      </div>

      {/* CTA Newsletter */}
      <div className="section">
        <div className="container">
          <div className="cta-box">
            <div className="cta-content">
              <h2>Sẵn sàng cho chuyến đi tuyệt nhất?</h2>
              <p>Nhận ngay mã ưu đãi 10% áp dụng cho đơn đặt vé đầu tiên qua email.</p>
              <div className="cta-form">
                <input type="email" placeholder="Nhập email của bạn..." />
                <button className="btn btn-primary">Nhận mã</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
