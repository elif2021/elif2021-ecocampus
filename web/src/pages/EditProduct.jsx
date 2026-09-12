import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './dashboard.css';
import './EditProduct.css';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Ürün bilgilerini çek
    fetch(`http://localhost:5000/api/products/${id}`, {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError('Ürün bulunamadı');
          setLoading(false);
          return;
        }
        setTitle(data.title);
        setPrice(data.price);
        setCategory(data.category_id);
        setImageUrl(data.image_url || '');
        setDescription(data.description || '');
        setLoading(false);
      })
      .catch(() => {
        setError('Ürün yüklenirken hata oluştu');
        setLoading(false);
      });

    // Kategorileri çek
    fetch('http://localhost:5000/api/categories')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCategories(data);
        }
      });
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const token = localStorage.getItem('token');
    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({
        title,
        price,
        category_id: category,
        image_url: imageUrl,
        description
      })
    });

    if (res.ok) {
      setSuccess('İlan başarıyla güncellendi!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      setError('Güncelleme sırasında hata oluştu');
    }
  };

  if (loading) {
    return <div className="page-bg"><div className="main-box">Yükleniyor...</div></div>;
  }

  return (
    <div className="page-bg">
      <div className="edit-product-container">
        <h2 className="edit-product-title">İlanı Düzenle</h2>
        {error && <div className="edit-error-message">{error}</div>}
        {success && <div className="edit-success-message">{success}</div>}
        
        <form onSubmit={handleUpdate} className="edit-form">
          <div className="edit-form-group">
            <label className="edit-form-label">
              İlan Başlığı *
            </label>
            <input 
              type="text" 
              placeholder="Örn: İkinci El Ders Kitabı" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              required 
              className="edit-form-input"
            />
          </div>

          <div className="edit-form-group">
            <label className="edit-form-label">
              Fiyat (TL) *
            </label>
            <input 
              type="number" 
              placeholder="0 = Bağış" 
              value={price} 
              onChange={e => setPrice(Number(e.target.value))} 
              min={0} 
              required 
              className="edit-form-input"
            />
            <small className="edit-form-help">Bağış için 0 yazabilirsiniz</small>
          </div>

          <div className="edit-form-group">
            <label className="edit-form-label">
              Kategori *
            </label>
            <select 
              value={category} 
              onChange={e => setCategory(e.target.value)} 
              required
              className="edit-form-select"
            >
              <option value="">Kategori Seçiniz</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="edit-form-group">
            <label className="edit-form-label">
              Resim URL
            </label>
            <input 
              type="text" 
              placeholder="https://example.com/resim.jpg" 
              value={imageUrl} 
              onChange={e => setImageUrl(e.target.value)} 
              className="edit-form-input"
            />
            <small className="edit-form-help">Resim bağlantısı girin (opsiyonel)</small>
          </div>

          <div className="edit-form-group">
            <label className="edit-form-label">
              İletişim Bilgisi / Açıklama
            </label>
            <textarea 
              placeholder="Telefon numarası, e-posta veya ürün açıklaması yazabilirsiniz. Bu bilgiler sadece giriş yapan kullanıcılar tarafından görülebilir." 
              value={description} 
              onChange={e => setDescription(e.target.value)}
              rows={5}
              className="edit-form-textarea"
            />
            <small className="edit-form-help">Sadece giriş yapan kullanıcılar görebilir</small>
          </div>

          <div className="edit-form-buttons">
            <button type="submit" className="contact-btn">
              ✓ Güncelle
            </button>
            <button 
              type="button" 
              className="contact-btn edit-cancel-btn"
              style={{background: '#666', flex: 1}}
              onClick={() => navigate('/dashboard')}
            >
              ✕ İptal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;
