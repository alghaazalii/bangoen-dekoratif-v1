# 🚀 Quick Start - Bangoen Dekoratif

Panduan cepat untuk menjalankan website dalam 3 menit!

## ⚡ Setup Cepat

```bash
# 1. Extract file ZIP
# 2. Buka terminal di folder project
# 3. Jalankan:

npm install
npm run dev
```

Website akan terbuka di: **http://localhost:3000**

---

## 📦 Isi Package

- ✅ React 18 + Vite
- ✅ Tailwind CSS
- ✅ Lucide Icons
- ✅ Responsive Design
- ✅ Animated Components
- ✅ Production Ready

---

## 📚 Dokumentasi Lengkap

- **SETUP-GUIDE.md** - Panduan setup lengkap step-by-step
- **FEATURES.md** - Dokumentasi semua fitur dan cara customize
- **README.md** - Overview project dan tech stack

---

## 🎨 Fitur Utama

### 1. **Navbar**
- Sticky navigation dengan backdrop blur
- Mobile responsive menu
- Shopping cart badge

### 2. **Hero Section**
- Full-screen hero dengan gradient
- Animated entrance
- CTA button

### 3. **Product Grid**
- Responsive grid (2-4 columns)
- Filter tabs
- Hover effects
- Add to cart

### 4. **Animated Counter**
- Smooth counting animation
- Intersection Observer
- Stats display

### 5. **Footer**
- 4-column layout
- Social media links
- Contact info

---

## 🎯 Struktur File

```
bangoen-dekoratif/
├── src/
│   ├── App.jsx           ← Main component
│   ├── main.jsx          ← Entry point
│   └── index.css         ← Global styles
├── index.html            ← HTML template
├── package.json          ← Dependencies
├── vite.config.js        ← Vite config
├── tailwind.config.js    ← Tailwind config
└── README.md             ← Documentation
```

---

## ✏️ Quick Customization

### Ganti Brand Name
**File:** `src/App.jsx`
**Cari:** `Bangoen Dekoratif`
**Ganti dengan:** Nama brand Anda

### Ganti Warna
**File:** `tailwind.config.js`
```js
colors: {
  'forest-green': {
    DEFAULT: '#0f3d2e',  // ← Warna utama
  }
}
```

### Tambah Produk
**File:** `src/App.jsx`
**Cari:** `const products = [`
**Tambah:**
```js
{
  name: 'Produk Baru',
  price: 'Rp 150.000',
  rating: 4.9,
  image: 'url-gambar'
}
```

---

## 🌐 Deploy

### Vercel (Termudah)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload folder 'dist' ke Netlify
```

---

## 🆘 Troubleshooting

**Port sudah dipakai?**
```bash
# Edit vite.config.js, ganti port: 3000 jadi 3001
```

**npm install error?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Style tidak muncul?**
```bash
# Pastikan src/index.css ada dan berisi:
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 📱 Test Responsive

1. Buka website
2. Tekan `F12` (DevTools)
3. Klik icon device toolbar
4. Test di iPhone, iPad, Desktop

---

## ✅ Checklist

- [ ] Node.js v16+ terinstall
- [ ] `npm install` berhasil
- [ ] `npm run dev` jalan tanpa error
- [ ] Website terbuka di browser
- [ ] Responsive di mobile & desktop
- [ ] Hover effects bekerja
- [ ] Counter animation jalan

---

## 💡 Next Steps

1. ✅ Setup project
2. 🎨 Customize warna & brand
3. 📝 Edit konten (teks, produk)
4. 🖼️ Ganti placeholder dengan gambar real
5. 🌐 Deploy ke hosting

---

## 🎓 Learn More

- **React**: https://react.dev/
- **Tailwind**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/

---

**Selamat Berkarya! 🎉**

Untuk bantuan lebih lanjut, baca **SETUP-GUIDE.md** dan **FEATURES.md**
