import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';
import './TourCard.css';

export default function TourCard({ tour }) {
  const imageUrl = tour.cover_image?.startsWith('http') ? tour.cover_image : 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800';

  return (
    <Link to={`/tours/${tour.slug || tour.id}`} className="tour-card card">
      <div className="tour-card-header img-overlay">
        <img src={imageUrl} alt={tour.name} loading="lazy" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800'; }} />
        <div className="tour-card-badges">
          {tour.is_featured && <span className="badge badge-secondary" style={{ backdropFilter: 'blur(4px)', background: 'rgba(232,168,56,0.8)', color: '#fff' }}>Khuyên dùng</span>}
          {tour.category && <span className="badge badge-primary" style={{ backdropFilter: 'blur(4px)', background: 'rgba(13,92,99,0.9)', color: '#fff' }}>{tour.category.name}</span>}
        </div>
      </div>
      
      <div className="tour-card-body">
        <div className="tour-card-meta">
          <span>📍 {tour.destination}</span>
          <span>⏱️ {tour.duration_days} ngày {tour.duration_nights} đêm</span>
        </div>
        
        <h3 className="tour-card-title">{tour.name}</h3>
        
        <div className="tour-card-rating">
          <span className="stars">{'★'.repeat(tour.avg_rating || 0)}{'☆'.repeat(5 - (tour.avg_rating || 0))}</span>
          <span className="review-count">({tour.total_reviews} đánh giá)</span>
        </div>
        
        <div className="tour-card-footer">
          <div className="tour-price">
            <span className="price-label">Từ</span>
            <strong className="price-amount">{formatCurrency(tour.price_adult)}</strong>
          </div>
          <span className="btn btn-primary btn-sm btn-icon" style={{ borderRadius: '50%' }}>→</span>
        </div>
      </div>
    </Link>
  );
}
