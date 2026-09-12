import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';
function ProductContactModal({ open, onClose, description }) {
  if (!open) return null;
  return ReactDOM.createPortal(
    <div className="modal-overlay">
      <div className="modal-content">
        <h4 className="modal-title">İletişim Bilgisi / Açıklama</h4>
        <div className="modal-description">{description !== undefined && description !== null && description !== '' ? description : 'Bilgi yok.'}</div>
        <button className="modal-close-btn" onClick={onClose}>Kapat</button>
      </div>
    </div>,
    document.body
  );
}

import './dashboard.css';


function handleLogout() {
  localStorage.removeItem('token');
  window.location.href = '/';
}

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDescription, setModalDescription] = useState('');
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    // Giriş yapmamışsa bilgi-gizli sayfasına yönlendir
    if (!isLoggedIn) {
      navigate('/bilgi-gizli');
      return;
    }

    fetch('http://localhost:5000/api/products', {
      headers: isLoggedIn ? { 'Authorization': 'Bearer ' + localStorage.getItem('token') } : {}
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error('Products API error:', data);
          setProducts([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch products:', err);
        setProducts([]);
        setLoading(false);
      });
    // Kategorileri çek
    fetch('http://localhost:5000/api/categories')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCategories(data);
        } else {
          console.error('Categories API error:', data);
          setCategories([]);
        }
      })
      .catch(err => {
        console.error('Failed to fetch categories:', err);
        setCategories([]);
      });
  }, [isLoggedIn]);

  // İlan ekleme formu
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');

  // Yeni kategori ekle
  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;
    const res = await fetch('http://localhost:5000/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newCategory })
    });
    if (res.ok) {
      const cat = await res.json();
      setCategories([...categories, cat]);
      setCategory(cat.id);
      setShowNewCategoryInput(false);
      setNewCategory('');
      setFormError('');
    } else {
      const err = await res.json();
      setFormError('Kategori eklenemedi: ' + (err.error || 'Bilinmeyen hata'));
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');

    const token = localStorage.getItem('token');
    if (!token) {
      setFormError('Giriş yapmalısınız');
      return;
    }

    const res = await fetch('http://localhost:5000/api/products', {
      method: 'POST',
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
      const newProduct = await res.json();
      setProducts([...products, newProduct]);
      setTitle('');
      setPrice(0);
      setCategory('');
      setImageUrl('');
      setSuccess('İlan başarıyla eklendi!');
      setDescription('');
    } else {
      setFormError('İlan eklenirken bir hata oluştu');
    }
  };

  return (
    <>
      <div className="page-bg">
        {isLoggedIn && (
          <div style={{background: '#4CAF50', color: 'white', padding: '10px', textAlign: 'center', marginBottom: '10px'}}>
            ✓ Giriş yapıldı - Artık tüm ilan bilgilerini görebilir ve ilan ekleyebilirsiniz
          </div>
        )}
        <div className="vitrin-box">
          {isLoggedIn && <button className="logout-btn" onClick={handleLogout}>Çıkış Yap</button>}
          <h2>Vitrin</h2>
          {loading ? <div>Yükleniyor...</div> : (
            <ul className="products-list">
              {products.map(product => (
                <li key={product.id} className="product-card">
                  <img src={product.image_url} alt={product.title} />
                  <strong>{product.title}</strong>
                  <div className="price">{product.price === 0 ? 'Bağış' : product.price + ' TL'}</div>
                  <div className="category">Kategori: {categories.find(cat => cat.id === product.category_id)?.name || product.category_id}</div>
                  {isLoggedIn && (
                    <>
                      <button className="edit-btn" onClick={() => window.location.href = `/edit/${product.id}`}>Düzenle</button>
                      <button className="delete-btn" onClick={async () => {
                        const token = localStorage.getItem('token');
                        if (!token) return alert('Giriş yapmalısınız');
                        const res = await fetch(`http://localhost:5000/api/products/${product.id}`, {
                          method: 'DELETE',
                          headers: { 'Authorization': 'Bearer ' + token }
                        });
                        if (res.ok) setProducts(products.filter(p => p.id !== product.id));
                        else alert('Silme başarısız');
                      }}>Sil</button>
                    </>
                  )}
                  <button className="contact-btn" onClick={() => {
                    const desc = typeof product.description === 'undefined' ? '' : product.description;
                    console.log('Butona tıklandı, description:', desc);
                    setModalDescription(desc);
                    setModalOpen(true);
                  }}>
                    İletişim Bilgisi / Açıklama
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <hr />
        {isLoggedIn && (
          <div className="add-product-section">
            <h3>Yeni İlan Ekle</h3>
            <form onSubmit={handleAddProduct}>
              <input type="text" placeholder="Başlık" value={title} onChange={e => setTitle(e.target.value)} required />
              <input type="number" placeholder="Fiyat" value={price} onChange={e => setPrice(Number(e.target.value))} min={0} required />
              <select value={category} onChange={e => {
                if (e.target.value === '__new__') {
                  setShowNewCategoryInput(true);
                  setCategory('');
                } else {
                  setCategory(e.target.value);
                  setShowNewCategoryInput(false);
                }
              }} required>
                <option value="">Kategori Seçiniz</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
                <option value="__new__">+ Yeni Kategori Ekle</option>
              </select>
              {showNewCategoryInput && (
                <div style={{display:'flex',gap:8,margin:'8px 0'}}>
                  <input type="text" placeholder="Yeni kategori adı" value={newCategory} onChange={e => setNewCategory(e.target.value)} />
                  <button type="button" onClick={handleAddCategory}>Ekle</button>
                </div>
              )}
              <textarea placeholder="Açıklama / İletişim Bilgisi" value={description} onChange={e => setDescription(e.target.value)} style={{resize:'vertical',minHeight:60}} required />
              <input type="text" placeholder="Resim URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required />
              <button type="submit">İlanı Ekle</button>
            </form>
            {formError && <div style={{color:'red', marginTop:'8px'}}>{formError}</div>}
            {success && <div style={{color:'green', marginTop:'8px'}}>{success}</div>}
          </div>
        )}
      </div>
      <ProductContactModal open={modalOpen} onClose={() => setModalOpen(false)} description={modalDescription} />
    </>
  );
}

export default Dashboard;
