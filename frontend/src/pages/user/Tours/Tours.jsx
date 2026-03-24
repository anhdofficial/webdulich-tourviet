import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { tourApi, categoryApi } from '../../../api';
import TourCard from '../../../components/TourCard/TourCard';
import './Tours.css';

const SORT_OPTIONS = [
  { value: 'createdAt-DESC', label: 'Mới nhất' },
  { value: 'price_adult-ASC', label: 'Giá tăng dần' },
  { value: 'price_adult-DESC', label: 'Giá giảm dần' },
  { value: 'avg_rating-DESC', label: 'Đánh giá cao nhất' },
  { value: 'total_bookings-DESC', label: 'Phổ biến nhất' },
];

export default function Tours() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tours, setTours] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category_id: searchParams.get('category_id') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
    featured: searchParams.get('featured') || '',
    sort: 'createdAt',
    order: 'DESC',
    page: 1,
  });
  const [sortVal, setSortVal] = useState('createdAt-DESC');

  useEffect(() => { categoryApi.getAll().then(r => setCategories(r.data || [])); }, []);

  const fetchTours = useCallback(() => {
    setLoading(true);
    tourApi.getAll({ ...filters, limit: 12 }).then(res => {
      setTours(res.data?.tours || []);
      setTotal(res.data?.total || 0);
      setTotalPages(res.data?.total_pages || 1);
    }).finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => { fetchTours(); }, [fetchTours]);

  const handleFilter = (key, value) => {
    setFilters(f => ({ ...f, [key]: value, page: 1 }));
  };

  const handleSort = (val) => {
    setSortVal(val);
    const [sort, order] = val.split('-');
    setFilters(f => ({ ...f, sort, order, page: 1 }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTours();
  };

  return (
    <div className="tours-page">
      {/* Header */}
      <div className="tours-header">
        <div className="container">
          <div className="tours-header-inner">
            <div>
              <p className="label-tag">🗺️ Danh sách tour</p>
              <h1 className="section-title">Khám phá các tour du lịch</h1>
              <p className="section-subtitle">Tìm kiếm hành trình hoàn hảo dành cho bạn</p>
            </div>
            <form className="header-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Tìm tour theo tên, địa điểm..."
                value={filters.search}
                onChange={(e) => handleFilter('search', e.target.value)}
                className="form-input"
              />
              <button type="submit" className="btn btn-primary">Tìm kiếm</button>
            </form>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="tours-layout">
          {/* Sidebar Filters */}
          <aside className="filter-sidebar">
            <div className="filter-section">
              <h4>Danh mục</h4>
              <label className={`filter-item ${!filters.category_id ? 'active' : ''}`}>
                <input type="radio" name="cat" value="" checked={!filters.category_id} onChange={() => handleFilter('category_id', '')} />
                🌐 Tất cả
              </label>
              {categories.map(cat => (
                <label key={cat.id} className={`filter-item ${filters.category_id == cat.id ? 'active' : ''}`}>
                  <input type="radio" name="cat" value={cat.id} checked={filters.category_id == cat.id} onChange={() => handleFilter('category_id', cat.id)} />
                  {cat.icon} {cat.name}
                </label>
              ))}
            </div>

            <div className="filter-section">
              <h4>Khoảng giá (VNĐ)</h4>
              <div className="price-range">
                <input className="form-input" type="number" placeholder="Từ" value={filters.min_price} onChange={(e) => handleFilter('min_price', e.target.value)} />
                <span>—</span>
                <input className="form-input" type="number" placeholder="Đến" value={filters.max_price} onChange={(e) => handleFilter('max_price', e.target.value)} />
              </div>
            </div>

            <div className="filter-section">
              <h4>Lọc theo</h4>
              <label className="filter-item">
                <input type="checkbox" checked={filters.featured === 'true'} onChange={(e) => handleFilter('featured', e.target.checked ? 'true' : '')} />
                ⭐ Tour nổi bật
              </label>
            </div>

            <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => setFilters({ search: '', category_id: '', min_price: '', max_price: '', featured: '', sort: 'createdAt', order: 'DESC', page: 1 })}>
              Xóa bộ lọc
            </button>
          </aside>

          {/* Main Content */}
          <div className="tours-main">
            <div className="tours-toolbar">
              <p className="tour-count"><strong>{total}</strong> tour được tìm thấy</p>
              <div className="sort-select-wrap">
                <span>Sắp xếp:</span>
                <select className="form-select" value={sortVal} onChange={(e) => handleSort(e.target.value)} style={{ width: 'auto' }}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading-page"><div className="spinner" /></div>
            ) : tours.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3>Không tìm thấy tour</h3>
                <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
              </div>
            ) : (
              <>
                <div className="grid-auto">
                  {tours.map(tour => <TourCard key={tour.id} tour={tour} />)}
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
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
