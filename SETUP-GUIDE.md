# 🚀 Panduan Setup Lengkap - Bangoen Dekoratif

Panduan step-by-step untuk menjalankan website Bangoen Dekoratif di komputer Anda.

## 📋 Prerequisites (Yang Harus Disiapkan)

Sebelum memulai, pastikan sudah install:

1. **Node.js** (versi 16 atau lebih baru)
   - Download di: https://nodejs.org/
   - Cek versi: `node --version`

2. **npm** (biasanya sudah include dengan Node.js)
   - Cek versi: `npm --version`

3. **Text Editor** (pilih salah satu):
   - VS Code (recommended): https://code.visualstudio.com/
   - Sublime Text
   - Atom

## 🎯 Opsi Setup

Ada 2 cara setup project ini:

### **Opsi A: Setup dari File yang Sudah Ada** (TERMUDAH)

Jika Anda sudah punya semua file ini, ikuti langkah berikut:

```bash
# 1. Buka terminal/command prompt di folder project

# 2. Install semua dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Website akan buka otomatis di browser: `http://localhost:3000`

---

### **Opsi B: Setup dari Awal dengan Vite** (LENGKAP)

Jika ingin membuat project dari nol:

#### **Step 1: Buat Project Baru**

```bash
# Buat project React dengan Vite
npm create vite@latest bangoen-dekoratif -- --template react

# Masuk ke folder project
cd bangoen-dekoratif
```

#### **Step 2: Install Dependencies**

```bash
# Install dependencies dasar
npm install

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install Lucide React (untuk icons)
npm install lucide-react
```

#### **Step 3: Setup Tailwind CSS**

**Edit `tailwind.config.js`:**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': {
          DEFAULT: '#0f3d2e',
          dark: '#0a2d20',
          light: '#1a5442',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Edit `src/index.css`:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}
```

#### **Step 4: Copy Files**

Copy file-file berikut ke project Anda:

1. `src/App.jsx` - Component utama (dari bangoen-dekoratif.jsx)
2. `src/index.css` - Global styles
3. `index.html` - Entry HTML
4. `vite.config.js` - Vite config
5. `package.json` - Dependencies

#### **Step 5: Jalankan Project**

```bash
npm run dev
```

Website akan buka di: `http://localhost:3000`

---

## 🗂️ Struktur Folder

Setelah setup, struktur folder Anda akan seperti ini:

```
bangoen-dekoratif/
├── node_modules/          # Dependencies (auto-generated)
├── public/                # Static files
├── src/
│   ├── App.jsx           # Main component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── package.json          # Dependencies & scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
└── README.md             # Documentation
```

---

## 🎨 Customization (Modifikasi)

### **1. Mengganti Logo/Brand Name**

Edit di `src/App.jsx`, cari section Navbar:

```jsx
<span className="text-2xl font-bold text-amber-50">
  Bangoen Dekoratif  {/* ← Ganti di sini */}
</span>
```

### **2. Mengganti Warna Tema**

Edit di `tailwind.config.js`:

```js
colors: {
  'forest-green': {
    DEFAULT: '#0f3d2e',  // ← Ganti warna utama
    dark: '#0a2d20',
    light: '#1a5442',
  },
}
```

Atau langsung di component, cari semua instance `#0f3d2e` dan ganti.

### **3. Menambah/Edit Produk**

Edit di `src/App.jsx`, cari `ProductGrid` component:

```jsx
const products = [
  { 
    name: 'Nama Produk Baru',    // ← Nama produk
    price: 'Rp 150.000',         // ← Harga
    rating: 4.9,                 // ← Rating
    image: 'url-gambar'          // ← URL gambar
  },
  // Tambah produk lainnya...
];
```

### **4. Mengganti Konten Hero**

Edit di `src/App.jsx`, cari `HeroSection` component:

```jsx
<h1 className="text-5xl...">
  Hadirkan Keindahan        {/* ← Ganti judul */}
  <span>Alam ke Rumah Anda</span>
</h1>
<p className="text-lg...">
  Temukan koleksi...         {/* ← Ganti deskripsi */}
</p>
```

### **5. Mengganti Informasi Kontak**

Edit di `src/App.jsx`, cari `Footer` component:

```jsx
<span>Jl. Tanaman Hias No. 123...</span>  {/* ← Alamat */}
<span>+62 812-3456-7890</span>            {/* ← Telepon */}
<span>hello@bangoendekoratif.com</span>   {/* ← Email */}
```

---

## 📱 Testing Responsive

Test di berbagai ukuran layar:

### **1. Chrome DevTools**

- Buka website
- Tekan `F12` atau `Ctrl+Shift+I`
- Klik icon "Toggle device toolbar" (atau `Ctrl+Shift+M`)
- Pilih device: iPhone, iPad, Desktop

### **2. Resize Browser**

- Perkecil dan perbesar jendela browser
- Pastikan layout tetap rapi di semua ukuran

---

## 🚀 Build untuk Production

Ketika siap untuk deploy:

```bash
# Build project
npm run build

# Preview build result
npm run preview
```

Folder `dist/` berisi file production-ready yang siap di-deploy.

---

## 🌐 Deployment

### **Deploy ke Vercel (Recommended)**

1. Buat akun di [Vercel](https://vercel.com)
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Deploy:
   ```bash
   vercel
   ```
4. Follow instruksi di terminal

### **Deploy ke Netlify**

1. Build project: `npm run build`
2. Buat akun di [Netlify](https://www.netlify.com)
3. Drag & drop folder `dist/` ke Netlify Dashboard

### **Deploy ke GitHub Pages**

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```
2. Tambah di `package.json`:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Build & deploy:
   ```bash
   npm run build
   npm run deploy
   ```

---

## 🐛 Troubleshooting (Jika Ada Masalah)

### **Problem: `npm install` error**

**Solusi:**
```bash
# Hapus node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install
```

### **Problem: Port 3000 already in use**

**Solusi:**

Edit `vite.config.js`:
```js
server: {
  port: 3001,  // ← Ganti port
  open: true,
}
```

### **Problem: Styles tidak muncul**

**Solusi:**

1. Pastikan `src/index.css` ada dan berisi:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

2. Pastikan import di `src/main.jsx`:
   ```jsx
   import './index.css'
   ```

### **Problem: Icons tidak muncul**

**Solusi:**

Install ulang lucide-react:
```bash
npm install lucide-react
```

### **Problem: Build gagal**

**Solusi:**

1. Clear cache:
   ```bash
   npm run dev -- --force
   ```

2. Atau hapus `.vite` folder:
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

---

## 📚 Resources & Documentation

- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **Lucide Icons**: https://lucide.dev/

---

## ✅ Checklist Setup

Gunakan checklist ini untuk memastikan setup berhasil:

- [ ] Node.js terinstall (v16+)
- [ ] npm terinstall
- [ ] Project folder sudah ada
- [ ] `npm install` berhasil
- [ ] `npm run dev` berjalan tanpa error
- [ ] Website terbuka di browser
- [ ] Semua section muncul dengan benar
- [ ] Responsive di mobile & desktop
- [ ] Hover effects bekerja
- [ ] Counter animation berjalan

---

## 💡 Tips Pro

1. **Hot Reload**: Vite otomatis reload saat Anda save file
2. **Component Isolation**: Test component satu per satu untuk debugging
3. **Console Check**: Buka browser console (`F12`) untuk cek error
4. **Git**: Gunakan Git untuk version control
5. **Environment Variables**: Gunakan `.env` untuk data sensitif

---

## 🆘 Butuh Bantuan?

Jika masih ada masalah:

1. Cek browser console untuk error messages
2. Baca error message dengan teliti
3. Google error message spesifik
4. Cek dokumentasi official (React, Vite, Tailwind)
5. Tanya di forum:
   - Stack Overflow
   - Reddit r/reactjs
   - Discord React community

---

**Happy Coding! 🎉**

Dibuat dengan ❤️ untuk Bangoen Dekoratif
