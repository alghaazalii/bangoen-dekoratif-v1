# Bangoen Dekoratif - E-Commerce Website

Website e-commerce modern untuk tanaman hias dan dekorasi dengan React + Tailwind CSS.

## 🎨 Design Features

- **Modern & Clean Design** - Mengikuti desain referensi dengan nuansa natural dan premium
- **Responsive Layout** - Optimized untuk mobile, tablet, dan desktop
- **Smooth Animations** - Animasi halus pada scroll dan hover interactions
- **Counter Animations** - Animated statistics counter
- **Color Palette**:
  - Primary: `#0f3d2e` (Dark Green)
  - Secondary: Sage Green & Amber
  - Accent: Cream/Off-white

## 🛠️ Tech Stack

- **React 18+** - UI Library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup dengan Vite

```bash
# 1. Buat project Vite baru
npm create vite@latest bangoen-dekoratif -- --template react

# 2. Masuk ke folder project
cd bangoen-dekoratif

# 3. Install dependencies
npm install

# 4. Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. Install Lucide React untuk icons
npm install lucide-react
```

### Konfigurasi Tailwind CSS

Edit file `tailwind.config.js`:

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
        'forest-green': '#0f3d2e',
        'sage': '#87a96b',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

Edit file `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Menjalankan Website

```bash
# Copy file bangoen-dekoratif.jsx ke src/App.jsx
# Atau ganti import di src/main.jsx

npm run dev
```

Website akan berjalan di `http://localhost:5173`

## 📁 Component Structure

```
src/
├── App.jsx (bangoen-dekoratif.jsx)
│   ├── Navbar - Navigation dengan logo dan menu
│   ├── HeroSection - Hero banner dengan CTA
│   ├── Categories - Kategori produk
│   ├── ProductGrid - Grid produk dengan filter
│   ├── StatsSection - Statistik dengan animated counter
│   ├── EducationSection - Panduan perawatan tanaman
│   ├── CareSteps - Tips merawat tanaman
│   ├── InstagramGallery - Galeri Instagram
│   ├── Newsletter - Form newsletter
│   └── Footer - Footer dengan informasi kontak
```

## 🎯 Key Features

### 1. **Navbar**
- Sticky navigation dengan backdrop blur
- Mobile responsive menu
- Shopping cart badge
- Search, wishlist, dan user icons

### 2. **Hero Section**
- Full-screen hero dengan gradient background
- Animated text dan image
- CTA button dengan hover effect
- Feature strip dengan icons

### 3. **Product Grid**
- Responsive grid layout (2-4 columns)
- Filter tabs untuk kategori
- Product cards dengan:
  - Image placeholder
  - Rating display
  - Add to cart button
  - Wishlist icon
  - Hover animations

### 4. **Animated Counter**
- Intersection Observer untuk trigger
- Smooth number counting animation
- Statistik produk, pelanggan, dan pengiriman

### 5. **Education & Care Sections**
- Tips perawatan tanaman
- Icon-based feature list
- Grid layout dengan cards

### 6. **Instagram Gallery**
- Grid 2x4 atau 4x1 responsive
- Hover overlay effect
- Instagram icon pada hover

### 7. **Newsletter**
- Email subscription form
- Gradient background matching theme
- Responsive layout

### 8. **Footer**
- 4-column layout (mobile: stacked)
- Social media links
- Contact information
- Navigation links

## 🎨 Customization

### Mengganti Warna

Edit di component atau tambahkan di `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      'primary': '#0f3d2e',
      'secondary': '#1a5442',
      'accent': '#f59e0b',
    }
  }
}
```

### Menambah Produk

Edit array `products` di component `ProductGrid`:

```jsx
const products = [
  { 
    name: 'Nama Tanaman', 
    price: 'Rp 100.000', 
    rating: 4.8, 
    image: 'url-image' 
  },
  // ... tambah produk lainnya
];
```

### Menambah Animasi

Component sudah include animasi CSS. Untuk menambah animasi lebih:

```bash
# Install Framer Motion (opsional)
npm install framer-motion

# Install AOS (opsional)
npm install aos
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload folder 'dist' ke Netlify
```

### Build untuk Production

```bash
npm run build
```

Output akan ada di folder `dist/`

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px  
- Desktop: > 1024px

## 🎯 Performance Tips

1. **Lazy Loading Images** - Tambahkan lazy loading untuk gambar produk
2. **Code Splitting** - Gunakan React.lazy() untuk component besar
3. **Optimize Images** - Compress gambar sebelum upload
4. **CDN** - Host static assets di CDN

## 📄 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📝 License

MIT License - feel free to use for personal or commercial projects

## 📞 Support

Untuk pertanyaan atau bantuan:
- Email: hello@bangoendekoratif.com
- Instagram: @bangoendekoratif

---

**Dibuat dengan ❤️ untuk Bangoen Dekoratif**
