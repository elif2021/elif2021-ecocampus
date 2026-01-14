# EcoCampus

Sürdürülebilir Kampüs Pazaryeri

## Proje Hakkında
EcoCampus, üniversite öğrencilerinin kullanmadıkları ders materyallerini, kitaplarını veya eşyalarını satabilecekleri ya da ihtiyaç sahiplerine ücretsiz bağışlayabilecekleri bir platformdur.

### Mimari
- **Backend API:** Node.js, Express.js, PostgreSQL, JWT, bcrypt, MVC
- **Web Dashboard:** React (Vite), React Router
- **Mobil Uygulama:** React Native (Expo)

### Teslim Tarihi
14 Ocak 2026, Saat 23:59

### Teknik Gereksinimler
- Backend: Node.js, Express.js, PostgreSQL, MVC, JWT, bcrypt, .env
- Web: React (Vite), React Router
- Mobil: React Native (Expo)

### Veritabanı Tasarımı
- **Users:** id, username, email, password, created_at
- **Categories:** id, name, icon
- **Products:** id, title, price, description, image_url, user_id (FK), category_id (FK)

### Fonksiyonel Özellikler
- Kimlik doğrulama (JWT)
- Ürün listeleme, detay görüntüleme
- İlan verme, güncelleme, silme
- Veri senkronizasyonu (web & mobil)

## Web Uygulamasını Çalıştırma

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm (v8 veya üzeri)
- Backend API (çalışır durumda olmalı)

### Kurulum ve Başlatma
1. Terminalde web klasörüne geçin:
   ```sh
   cd web
   ```
2. Bağımlılıkları yükleyin:
   ```sh
   npm install
   ```
3. Geliştirme sunucusunu başlatın:
   ```sh
   npm run dev
   ```
4. Uygulamayı tarayıcıda açın:
   ```
   http://localhost:5173
   ```

### Notlar
- Web arayüzü, backend API ile haberleşir. Backend çalışmıyorsa ürünler ve kategoriler yüklenmez.
- .env dosyası gerekiyorsa, örnek olarak `.env` dosyasını inceleyin.
- Giriş yapmadan ürün açıklamaları gizli olur, giriş yaptıktan sonra tüm özellikler aktifleşir.

---
Her katman ve fonksiyon için ilgili klasörler ve dosyalar oluşturulacaktır. Ayrıntılı kurulum ve kullanım talimatları ilerleyen adımlarda eklenecektir.
