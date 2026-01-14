
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';

function InfoRestricted() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-bg">
      <div className="main-box">
        <h2>İletişim Bilgileri Sadece Üyelere Açık</h2>
        <p>İlanların iletişim bilgisi ve ayrıntılarını görebilmek için giriş yapmanız veya kayıt olmanız gerekmektedir.</p>
        <div className="main-btns">
          <button className="contact-btn" onClick={() => navigate('/login')}>Giriş Yap</button>
          <button className="contact-btn" onClick={() => navigate('/login')}>Kayıt Ol</button>
        </div>
      </div>
      <div className="vitrin-box">
        <h2>Vitrin</h2>
        {loading ? <div>Yükleniyor...</div> : (
          <ul className="products-list">
            {products.map(product => (
              <li key={product.id} className="product-card">
                <img src={product.image_url} alt={product.title} />
                <strong>{product.title}</strong>
                <div className="price">{product.price === 0 ? 'Bağış' : product.price + ' TL'}</div>
                <div className="category">Kategori: {product.category_id}</div>
                <button className="contact-btn" style={{opacity:0.7, cursor:'not-allowed'}} disabled>
                  İletişim Bilgisi / Açıklama (Giriş Gerekli)
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default InfoRestricted;
