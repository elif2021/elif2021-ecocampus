# EcoCampus Mobile App

React Native Expo ile geliştirilmiş EcoCampus mobil uygulaması.

## Özellikler

✅ Giriş yapmadan vitrin görüntüleme
✅ Kullanıcı kayıt ve giriş
✅ İlan ekleme, düzenleme, silme
✅ İletişim bilgilerini görüntüleme (sadece giriş yapanlar)
✅ Kategori seçimi
✅ Responsive tasarım

## Kurulum

### 1. Bağımlılıkları Yükle

```bash
cd mobile
npm install
```

### 2. API URL'sini Yapılandır

Her ekran dosyasında (`LoginScreen.js`, `HomeScreen.js`, `DashboardScreen.js`, `EditProductScreen.js`) şu satırı bulun:

```javascript
const API_URL = 'http://localhost:5000';
```

**Telefonda test ediyorsanız:**
- `localhost` yerine bilgisayarınızın IP adresini yazın
- Örnek: `const API_URL = 'http://192.168.1.100:5000';`

**IP adresinizi öğrenmek için:**
- Windows: `ipconfig` (PowerShell)
- Mac/Linux: `ifconfig` veya `ip addr`

### 3. Backend'in Çalıştığından Emin Olun

```bash
cd ../backend
node server.js
```

Backend `http://localhost:5000` adresinde çalışmalı.

### 4. Mobil Uygulamayı Başlat

```bash
cd mobile
npm start
# veya
npx expo start
```

## Çalıştırma Seçenekleri

Terminal'de QR kod göründükten sonra:

### Android Emülatör:
- `a` tuşuna basın

### iOS Simulator (sadece Mac):
- `i` tuşuna basın

### Fiziksel Telefon:
1. Telefonda **Expo Go** uygulamasını indirin
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)
2. QR kodu Expo Go ile tarayın
3. **ÖNEMLİ:** Telefon ve bilgisayar aynı WiFi ağında olmalı

## Ekranlar

### 1. Home (Vitrin)
- Giriş yapmadan tüm ilanları görebilirsiniz
- İletişim bilgileri gizlidir
- Giriş Yap / Kayıt Ol butonları

### 2. Login
- Giriş yapma
- Kayıt olma
- Mod geçişi

### 3. Dashboard
- İlan ekleme formu
- Tüm ilanları görüntüleme
- İletişim bilgilerini görme
- İlan düzenleme ve silme
- Çıkış yapma

### 4. EditProduct
- İlan bilgilerini güncelleme
- Kategori değiştirme

## Sorun Giderme

### "Network request failed" hatası
- Backend çalışıyor mu kontrol edin
- API URL'sindeki IP adresi doğru mu?
- Telefon ve bilgisayar aynı WiFi'de mi?
- Firewall backend portunu (5000) engelliyor olabilir

### "AsyncStorage has been extracted" uyarısı
- Normal, uygulama çalışmaya devam eder

### Expo Go bağlanamıyor
- Aynı WiFi ağında olduğunuzdan emin olun
- VPN kapalı olsun
- `npx expo start --tunnel` deneyin

## Geliştirme

### Yeni Özellik Eklemek
1. `screens/` klasöründe yeni ekran oluşturun
2. `App.js`'te Stack.Screen olarak ekleyin

### API Endpoint Değiştirmek
Her ekran dosyasının üstündeki `API_URL` sabitini güncelleyin.

## Notlar

- Bu uygulama development modundadır
- Production için API URL'lerini environment variable ile yönetin
- Güvenlik için token refresh mekanizması eklenebilir
