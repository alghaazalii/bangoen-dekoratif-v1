# 🎯 Features Documentation - Bangoen Dekoratif

Dokumentasi lengkap fitur-fitur yang ada di website ini.

## 📑 Table of Contents

1. [Navigation System](#navigation-system)
2. [Hero Section](#hero-section)
3. [Product Management](#product-management)
4. [Animations](#animations)
5. [Responsive Design](#responsive-design)
6. [Performance Optimizations](#performance-optimizations)

---

## 🧭 Navigation System

### Navbar Component

**Features:**
- Sticky navigation dengan backdrop blur effect
- Mobile hamburger menu
- Shopping cart badge dengan counter
- Smooth scroll ke sections

**Props & State:**
```jsx
const [isMenuOpen, setIsMenuOpen] = useState(false);
const [isScrolled, setIsScrolled] = useState(false);
```

**Customization:**

Menambah menu item:
```jsx
<a href="#new-section" className="text-amber-50...">
  New Menu
</a>
```

Mengubah style saat scroll:
```jsx
const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 20); // ← Adjust threshold
  };
  // ...
}, []);
```

---

## 🎨 Hero Section

### HeroSection Component

**Features:**
- Full-screen hero dengan gradient background
- Animated entrance (fadeInLeft & fadeInRight)
- Call-to-action button
- Decorative badge dengan rotation effect
- Feature strip dengan icons (Truck, Shield, Package)

**Layout:**
- Desktop: 2 kolom grid (content + image)
- Mobile: Stack vertical

**Customization:**

Mengubah hero text:
```jsx
<h1 className="text-5xl...">
  Your New Headline
  <span className="block text-amber-200">
    Your Subheadline
  </span>
</h1>
```

Mengubah CTA button:
```jsx
<button className="group bg-gradient...">
  Your CTA Text
  <ArrowRight className="w-5 h-5" />
</button>
```

---

## 🛍️ Product Management

### ProductGrid Component

**Features:**
- Responsive grid layout (2-4 columns)
- Filter tabs untuk kategori
- Product cards dengan:
  - Image placeholder
  - Product name & price
  - Star rating
  - Add to cart button
  - Wishlist button
  - Hover animations

**Data Structure:**
```jsx
const products = [
  {
    name: 'Product Name',
    price: 'Rp 100.000',
    rating: 4.9,
    image: 'product-image-url'
  }
];
```

**Adding New Products:**

```jsx
const products = [
  // Existing products...
  {
    name: 'New Plant',
    price: 'Rp 200.000',
    rating: 5.0,
    image: 'new-plant.jpg'
  }
];
```

**Filter System:**

```jsx
const [activeFilter, setActiveFilter] = useState('all');
const filters = ['Semua Produk', 'Terlaris', 'Terbaru', 'Favorit'];

// Implement filtering logic:
const filteredProducts = products.filter(product => {
  if (activeFilter === 'all') return true;
  // Add your filter logic here
  return product.category === activeFilter;
});
```

**Customizing Product Card:**

```jsx
<div className="group bg-white rounded-2xl...">
  {/* Image */}
  <div className="aspect-square...">
    {/* Replace with actual image: */}
    <img src={product.image} alt={product.name} />
  </div>
  
  {/* Info */}
  <div className="p-5">
    <h3>{product.name}</h3>
    <span>{product.price}</span>
  </div>
</div>
```

---

## ✨ Animations

### Animation System

**Built-in Animations:**

1. **Fade In Left**
   ```jsx
   <div className="animate-fadeInLeft">
     Content here
   </div>
   ```

2. **Fade In Right**
   ```jsx
   <div className="animate-fadeInRight">
     Content here
   </div>
   ```

3. **Fade In Up**
   ```jsx
   <div className="animate-fadeInUp">
     Content here
   </div>
   ```

### Counter Animation

**Counter Component:**

```jsx
<Counter end={500} duration={2000} suffix="+" />
```

**Props:**
- `end`: Target number
- `duration`: Animation duration in ms
- `suffix`: Text after number (e.g., "+", "k", "%")

**How it works:**
1. Uses Intersection Observer
2. Triggers when element is 50% visible
3. Smooth counting animation using requestAnimationFrame

**Customization:**

```jsx
const Counter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  // Adjust visibility threshold:
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    },
    { threshold: 0.5 } // ← Change this (0-1)
  );
  
  // ...
};
```

### Hover Effects

**Card Hover:**
```jsx
// Scale + Shadow + Translate
className="transform hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
```

**Button Hover:**
```jsx
// Scale + Color change
className="hover:scale-105 hover:bg-emerald-800 transition-all duration-300"
```

**Icon Hover:**
```jsx
// Rotate
className="group-hover:rotate-6 transition-all duration-300"
```

---

## 📱 Responsive Design

### Breakpoints

```jsx
// Tailwind breakpoints:
sm: '640px'   // Small devices
md: '768px'   // Medium devices (tablets)
lg: '1024px'  // Large devices (laptops)
xl: '1280px'  // Extra large devices
2xl: '1536px' // 2X large devices
```

### Responsive Classes

**Grid Layouts:**
```jsx
// 2 columns on mobile, 3 on tablet, 4 on desktop
className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
```

**Text Sizes:**
```jsx
// Responsive text
className="text-4xl md:text-5xl lg:text-7xl"
```

**Spacing:**
```jsx
// Responsive padding
className="px-4 sm:px-6 lg:px-8 py-20"
```

**Visibility:**
```jsx
// Hide on mobile, show on desktop
className="hidden md:flex"

// Show on mobile, hide on desktop
className="md:hidden"
```

### Mobile Menu

**Implementation:**
```jsx
const [isMenuOpen, setIsMenuOpen] = useState(false);

// Toggle button
<button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
  {isMenuOpen ? <X /> : <Menu />}
</button>

// Mobile menu
{isMenuOpen && (
  <div className="md:hidden bg-[#0f3d2e]">
    {/* Menu items */}
  </div>
)}
```

---

## ⚡ Performance Optimizations

### Implemented Optimizations

1. **React.StrictMode**
   ```jsx
   // In main.jsx
   <React.StrictMode>
     <App />
   </React.StrictMode>
   ```

2. **Intersection Observer**
   - Lazy trigger animations
   - Only animate when visible
   - Reduces initial render cost

3. **CSS Animations**
   - Hardware-accelerated
   - Better performance than JS animations
   - No re-renders

4. **Minimal Re-renders**
   - State localized to components
   - No unnecessary parent re-renders

### Future Optimizations

**1. Lazy Loading Images:**
```jsx
<img 
  src={product.image} 
  loading="lazy"  // ← Add this
  alt={product.name}
/>
```

**2. Code Splitting:**
```jsx
// Lazy load components
const ProductGrid = React.lazy(() => import('./ProductGrid'));

<Suspense fallback={<Loading />}>
  <ProductGrid />
</Suspense>
```

**3. Memoization:**
```jsx
import { useMemo } from 'react';

const ExpensiveComponent = ({ data }) => {
  const processedData = useMemo(
    () => expensiveCalculation(data),
    [data]
  );
  
  return <div>{processedData}</div>;
};
```

**4. Image Optimization:**
```jsx
// Use WebP format
<img src="image.webp" alt="..." />

// Or use picture element for fallback
<picture>
  <source srcset="image.webp" type="image/webp" />
  <img src="image.jpg" alt="..." />
</picture>
```

---

## 🎨 Styling System

### Color Palette

**Primary Colors:**
```jsx
// Forest Green
#0f3d2e - Main green
#0a2d20 - Dark green
#1a5442 - Light green

// Accent
#f59e0b - Amber 500
#d97706 - Amber 600
```

**Usage:**
```jsx
// Tailwind classes
className="bg-[#0f3d2e]"
className="text-amber-500"

// Or use custom config
className="bg-forest-green"
className="text-forest-green-dark"
```

### Typography

**Font Family:**
```jsx
// Google Fonts: Plus Jakarta Sans
font-sans // Default font in Tailwind config
```

**Font Sizes:**
```jsx
text-xs    // 0.75rem
text-sm    // 0.875rem
text-base  // 1rem
text-lg    // 1.125rem
text-xl    // 1.25rem
text-2xl   // 1.5rem
text-3xl   // 1.875rem
text-4xl   // 2.25rem
text-5xl   // 3rem
```

### Spacing

**Padding/Margin:**
```jsx
p-4   // 1rem (16px)
p-8   // 2rem (32px)
p-12  // 3rem (48px)
p-20  // 5rem (80px)
```

---

## 🔧 Utility Functions

### Smooth Scroll

```jsx
// Already implemented in CSS
html {
  scroll-behavior: smooth;
}

// Usage in links
<a href="#section-id">Jump to section</a>
```

### Format Price

```jsx
const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR'
  }).format(price);
};

// Usage
formatPrice(125000); // "Rp 125.000"
```

### Truncate Text

```jsx
const truncate = (str, maxLength) => {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
};

// Usage
truncate('Long product description...', 50);
```

---

## 🧪 Testing Tips

### Manual Testing Checklist

- [ ] All links work
- [ ] Mobile menu opens/closes
- [ ] Hover effects work
- [ ] Animations trigger on scroll
- [ ] Counter animates when visible
- [ ] Forms submit properly
- [ ] Responsive on mobile (375px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1920px)
- [ ] Works on Chrome
- [ ] Works on Firefox
- [ ] Works on Safari

### Browser Console

```jsx
// Check for errors
// Open: F12 or Ctrl+Shift+I
// No red errors should appear
```

---

## 📊 Component Architecture

```
App
├── Navbar
│   ├── Logo
│   ├── Menu Items
│   ├── Icons (Search, Cart, etc)
│   └── Mobile Menu
├── HeroSection
│   ├── Content
│   ├── Image
│   └── Feature Strip
├── Categories
│   └── Category Cards
├── ProductGrid
│   ├── Filter Tabs
│   ├── Product Cards
│   └── View More Button
├── StatsSection
│   └── Counter Components
├── EducationSection
│   ├── Image
│   └── Content with List
├── CareSteps
│   └── Step Cards
├── InstagramGallery
│   └── Image Grid
├── Newsletter
│   └── Email Form
└── Footer
    ├── Brand
    ├── Links
    └── Contact Info
```

---

## 🎯 Best Practices

1. **Component Reusability**
   - Extract repeated UI into components
   - Use props for customization
   - Keep components small and focused

2. **State Management**
   - Keep state close to where it's used
   - Use props for sharing data
   - Consider Context for global state

3. **Styling**
   - Use Tailwind utility classes
   - Extract common patterns
   - Keep custom CSS minimal

4. **Performance**
   - Lazy load images
   - Code split large components
   - Memoize expensive calculations

5. **Accessibility**
   - Use semantic HTML
   - Add alt text to images
   - Ensure keyboard navigation works
   - Test with screen readers

---

**Last Updated:** February 2026
**Version:** 1.0.0
