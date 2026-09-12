import pool from '../config/db.js';

export const getProducts = async () => {
  const result = await pool.query('SELECT * FROM products');
  return result.rows;
};

export const getProductById = async (id) => {
  const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
  return result.rows[0];
};

export const createProduct = async ({ title, price, description, image_url, user_id, category_id }) => {
  const result = await pool.query(
    'INSERT INTO products (title, price, description, image_url, user_id, category_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [title, price, description, image_url, user_id, category_id]
  );
  return result.rows[0];
};

export const updateProductById = async (id, { title, price, description, image_url, category_id }) => {
  const result = await pool.query(
    'UPDATE products SET title = $1, price = $2, description = $3, image_url = $4, category_id = $5 WHERE id = $6 RETURNING *',
    [title, price, description, image_url, category_id, id]
  );
  return result.rows[0];
};

export const deleteProductById = async (id) => {
  await pool.query('DELETE FROM products WHERE id = $1', [id]);
};
