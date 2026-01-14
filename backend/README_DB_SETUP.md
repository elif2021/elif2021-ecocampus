# Veritabanı Kurulum ve Test Verisi Yükleme Rehberi

## 1. Veritabanı Oluşturma
1. PostgreSQL ve pgAdmin kurulu olmalı.
2. pgAdmin'da sunucuya bağlanın.
3. "Databases"a sağ tıklayın → "Create → Database" seçin.
4. Database Name: **ecocampus** yazıp kaydedin.

## 2. Tabloları Oluşturma
1. "ecocampus" veritabanına sağ tıklayın → "Query Tool" açın.
2. `ecocampus_schema.sql` dosyasındaki kodu kopyalayıp çalıştırın:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    icon VARCHAR(255)
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    price INTEGER NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL
);
```

## 3. Örnek Kategori Ekleme
Kategorisiz ürün eklenemez! Önce örnek kategori ekleyin:

```sql
INSERT INTO categories (name, icon) VALUES ('Kitap', 'kitap.png');
INSERT INTO categories (name, icon) VALUES ('Elektronik', 'elektronik.png');
```

## 4. Test Kullanıcısı Ekleme (İsteğe Bağlı)
Şifreler hash'li olmalı, bu yüzden uygulama üzerinden kayıt olmanız önerilir.

## 5. Test Ürünü Ekleme (İsteğe Bağlı)
Önce bir kullanıcı ve kategori eklenmiş olmalı. Sonra:

```sql
INSERT INTO products (title, price, description, image_url, user_id, category_id)
VALUES ('Deneme Ürün', 0, 'Açıklama', 'https://images.unsplash.com/photo-1512820790803-83ca734da794', 1, 1);
```

## 6. Uygulama Kullanımı
- Kayıt olma, giriş yapma, ürün ekleme, ürün listeleme işlemlerini uygulama arayüzünden yapabilirsiniz.
- Kategori eklemeden ürün eklenemez!

---
Herhangi bir hata veya eksiklikte README.md ve bu dosyadaki adımları takip edin.