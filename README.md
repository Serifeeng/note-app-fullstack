# 🌸 Noteify - Cozy Kawaii Pixel-Art Not Defteri

Noteify, retro masaüstü pencerelerinden (Windows 95 / Classic macOS) esinlenen sevimli ve sıcak piksel sanatı temasına sahip, tam donanımlı (fullstack) bir not alma uygulamasıdır. 

Uygulamanın hem frontend hem de backend mimarisi tamamen **modüler (yarı bağımsız)** bir yapıya sahip olacak şekilde yeniden tasarlanmıştır.

---

## 💻 Önizleme & Görsel Tema

Uygulama; yumuşak pastel tonlar, 3D piksel düğmeler, retro başlık çubukları, sevimli kategori etiketleri ve özel animasyonlu sistem uyarı kutuları içeren özel bir arayüz tasarımına sahiptir:
*   **Renk Paleti**: Krem (`#faf5e6`), Sıcak Gold (`#f9e076`), Pastel Pembe (`#ffd1d7`), Pastel Mavi (`#bfe8ff`) ve çikolata konturları (`#332c25`).
*   **Yazı Tipleri**: Pencereler ve kodlar için `VT323` (piksel), not okuma ve form girişleri için sevimli `Fredoka` (yuvarlatılmış).
*   **Maskot**: Başlıkta yer alan sevimli uyuyan piksel kedi illüstrasyonu.

---

## ✨ Özellikler

1.  **Gelişmiş Arama**: Notların başlıklarında veya içeriklerinde eş zamanlı kelime bazlı canlı arama.
2.  **Kategori Yönetimi**: Notları *Kişisel*, *İş*, *Fikirler*, *Yapılacaklar* veya kullanıcıya özel oluşturulabilen sınırsız kategoriler ile etiketleme ve filtreleme.
3.  **Favorilere Ekleme**: Tek tıklamayla notları yıldızlama (favorilere eklenen notlar sarı yıldızla işaretlenir ve özel filtre ile sadece favoriler listelenebilir).
4.  **Not Güncelleme**: Not kartı üzerindeki "Düzenle" butonu yardımıyla notları anında düzenleyip güncelleme.
5.  **Sistem Bildirimleri (Toast)**: Not ekleme, silme, favoriye alma veya güncelleme işlemlerinden sonra sağ altta çıkan retro tarzda animasyonlu bildirim kutuları.

---

## 🛠️ Mimari Yapı

Uygulama, profesyonel standartlara uygun olarak katmanlı mimariyle (Separation of Concerns) kurgulanmıştır:

### Backend (node-app-backend)
Backend tarafı MVC (Model-View-Controller) prensibine göre modüler hale getirilmiştir:
*   **`models/Note.js`**: `category` ve `isFavorite` alanlarını barındıran MongoDB Mongoose şeması.
*   **`controllers/noteController.js`**: Arama, filtreleme ve CRUD operasyonlarının iş mantığını (business logic) yöneten bağımsız denetleyici katmanı.
*   **`routes/noteRoutes.js`**: İstekleri karşılayıp doğrudan controller fonksiyonlarına yönlendiren temiz yönlendirme katmanı.

### Frontend (Root / src)
Frontend tarafı servis odaklı bileşen mimarisine ayrılmıştır:
*   **`src/services/noteService.js`**: Backend API'si ile tüm HTTP (fetch) iletişimini yöneten servis katmanı.
*   **`src/components/`**: Yeniden kullanılabilir piksel tasarımlı React bileşenleri:
    *   `NoteCard.js`: Retro pencere şeklinde, yıldızlama, düzenleme ve silme aksiyonlu not kartı.
    *   `NoteForm.js`: Yeni not ekleme ve düzenleme işlemlerini yöneten pencere.
    *   `SearchBar.js`: Arama çubuğu, kategori butonları ve favori filtresini barındıran kontrol paneli.
    *   `Toast.js` & `ToastContext.js`: Global olarak her yerden çağrılabilen özel animasyonlu uyarı kutuları.

---

## 📂 Dosya Düzeni

```text
note-app-fullstack/
├── note-app-backend/        # Express Backend
│   ├── controllers/         # İş Mantığı (noteController.js)
│   ├── models/              # Mongoose Şemaları (Note.js)
│   ├── routes/              # Express Yönlendirmeleri (noteRoutes.js)
│   ├── index.js             # Sunucu Giriş Noktası
│   ├── .env                 # Veritabanı ve Port Bilgileri
│   └── package.json
│
├── public/                  # Statik Dosyalar (retro_pixel_cat.png)
├── src/                     # React Frontend
│   ├── components/          # Piksel Tasarımlı Bileşenler
│   ├── services/            # API Servis Katmanı (noteService.js)
│   ├── App.js               # Ana Uygulama Birleştirici
│   ├── App.css              # Kawaii Piksel Tasarım CSS Sistemi
│   └── index.js
└── package.json
```

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları takip edin:

### Gereksinimler
*   Node.js (v16+)
*   MongoDB (Yerel veya Atlas)

### 1. Projeyi Klonlayın
```bash
git clone https://github.com/Serifeeng/note-app-fullstack.git
cd note-app-fullstack
```

### 2. Backend Kurulumu ve Çalıştırma
```bash
cd note-app-backend
npm install
```
`note-app-backend` klasörü içinde `.env` dosyası oluşturup yerel MongoDB URI'nizi tanımlayın (Varsayılan olarak `mongodb://localhost:27017/note-app-backend` kullanılmaktadır):
```env
MONGO_URI=mongodb://localhost:27017/note-app-backend
```
Backend sunucusunu başlatın:
```bash
node index.js
```
Sunucu varsayılan olarak **http://localhost:5000** portunda çalışacaktır.

### 3. Frontend Kurulumu ve Çalıştırma
Projenin ana klasörüne geri dönün:
```bash
cd ..
npm install
npm start
```
React uygulaması otomatik olarak tarayıcınızda **http://localhost:3000** adresinde açılacaktır.

---

## 📝 Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır.
