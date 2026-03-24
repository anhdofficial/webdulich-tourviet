import React, { useState, useEffect, useCallback } from 'react';
import { promotionApi } from '../../../api';
import { formatDate, formatCurrency } from '../../../utils/helpers';
import toast from 'react-hot-toast';

const EMPTY = { code: '', name: '', type: 'percent', value: '', min_order_amount: '', max_discount: '', usage_limit: '', start_date: '', end_date: '', is_active: true, description: '' };

export default function AdminPromotions() {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);

  const load = () => promotionApi.getAllAdmin().then(r => { setPromos(r.data || []); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await promotionApi.update(editing, form); toast.success('Cập nhật thành công!'); }
      else { await promotionApi.create(form); toast.success('Tạo mã thành công!'); }
      setModal(false); setForm(EMPTY); setEditing(null); load();
    } catch (err) { toast.error(err.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa mã khuyến mãi này?')) return;
    await promotionApi.remove(id);
    toast.success('Đã xóa'); load();
  };

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;

  return (
    <div>
      <div className="admin-toolbar">
        <div className="admin-page-header">
          <h1>Quản lý Khuyến mãi</h1>
          <p>{promos.length} mã giảm giá</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setForm(EMPTY); setEditing(null); setModal(true); }}>
          + Thêm mã mới
        </button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Mã</th><th>Tên</th><th>Loại</th><th>Giảm</th><th>Đơn tối thiểu</th><th>Sử dụng</th><th>Hết hạn</th><th>Trạng thái</th><th></th>
            </tr>
          </thead>
          <tbody>
            {promos.map(p => (
              <tr key={p.id}>
                <td><code style={{ background: 'var(--bg)', padding: '0.25rem 0.5rem', borderRadius: 6, fontWeight: 700, color: 'var(--primary)' }}>{p.code}</code></td>
                <td>{p.name}</td>
                <td><span className="badge badge-primary">{p.type === 'percent' ? 'Phần trăm' : 'Số tiền'}</span></td>
                <td><strong>{p.type === 'percent' ? `${p.value}%` : formatCurrency(p.value)}</strong></td>
                <td>{formatCurrency(p.min_order_amount)}</td>
                <td>{p.used_count}{p.usage_limit ? `/${p.usage_limit}` : ''}</td>
                <td>{p.end_date ? formatDate(p.end_date) : '—'}</td>
                <td>
                  <span className={`badge ${p.is_active ? 'badge-success' : 'badge-danger'}`}>{p.is_active ? 'Hoạt động' : 'Tắt'}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => { setForm({ ...p, start_date: p.start_date?.split('T')[0] || '', end_date: p.end_date?.split('T')[0] || '' }); setEditing(p.id); setModal(true); }}>Sửa</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing ? 'Chỉnh sửa mã' : 'Thêm mã khuyến mãi'}</h3>
              <button onClick={() => setModal(false)}>✕</button>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Mã *</label>
                  <input className="form-input" value={form.code} onChange={e => setForm({...form, code: e.target.value.toUpperCase()})} required placeholder="VD: SUMMER10" />
                </div>
                <div className="form-group">
                  <label className="form-label">Tên mã</label>
                  <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Mô tả ngắn" />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Loại giảm</label>
                  <select className="form-select" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                    <option value="percent">Phần trăm (%)</option>
                    <option value="fixed">Số tiền cố định</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Giá trị *</label>
                  <input className="form-input" type="number" value={form.value} onChange={e => setForm({...form, value: e.target.value})} required placeholder={form.type === 'percent' ? '10 (%)' : '100000 (VNĐ)'} />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Đơn tối thiểu (VNĐ)</label>
                  <input className="form-input" type="number" value={form.min_order_amount} onChange={e => setForm({...form, min_order_amount: e.target.value})} placeholder="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Giảm tối đa (VNĐ)</label>
                  <input className="form-input" type="number" value={form.max_discount} onChange={e => setForm({...form, max_discount: e.target.value})} placeholder="Không giới hạn" />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Ngày bắt đầu</label>
                  <input className="form-input" type="date" value={form.start_date} onChange={e => setForm({...form, start_date: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Ngày kết thúc</label>
                  <input className="form-input" type="date" value={form.end_date} onChange={e => setForm({...form, end_date: e.target.value})} />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Giới hạn sử dụng</label>
                  <input className="form-input" type="number" value={form.usage_limit} onChange={e => setForm({...form, usage_limit: e.target.value})} placeholder="Không giới hạn" />
                </div>
                <div className="form-group" style={{ justifyContent: 'flex-end' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginTop: 'auto', paddingBottom: '0.5rem' }}>
                    <input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} />
                    <span className="form-label" style={{ margin: 0 }}>Kích hoạt</span>
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Hủy</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Cập nhật' : 'Tạo mã'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
