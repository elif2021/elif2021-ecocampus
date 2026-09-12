import { getProducts, getProductById, createProduct, updateProductById, deleteProductById } from '../models/product.js';
import pool from '../config/db.js';
export const listProducts = async (req, res) => {
  try {
    const products = await getProducts();
    const isAuthenticated = req.user !== undefined;
    
    // Debug log
    console.log('listProducts çağrıldı');
    console.log('req.user:', req.user);
    console.log('isAuthenticated:', isAuthenticated);
    console.log('Authorization header:', req.headers.authorization);
    
    // Giriş yapmamışsa description yerine bilgi mesajı dön
    const filteredProducts = isAuthenticated
      ? products
      : products.map(product => ({
          ...product,
          description: 'Giriş yapınca görebilirsiniz.'
        }));
    res.json(filteredProducts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Ürün bulunamadı' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addProduct = async (req, res) => {
  try {
    // user_id'yi JWT'den al ve ekle
    const productData = { ...req.body, user_id: req.user.id };
    const product = await createProduct(productData);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updated = await updateProductById(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



export const deleteProduct = async (req, res) => {
  try {
    // Ürünü bul
    const result = await pool.query('SELECT user_id FROM products WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Ürün bulunamadı' });
    // Sadece ürün sahibi silebilir
    if (result.rows[0].user_id !== req.user.id) return res.status(403).json({ error: 'Yetkisiz işlem' });
    await deleteProductById(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
