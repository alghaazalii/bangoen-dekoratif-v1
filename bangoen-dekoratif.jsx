import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, User, Heart, Search, Menu, X, Leaf, Droplet, Sun, Phone, Mail, MapPin, Facebook, Instagram, Youtube, ArrowRight, Star, Package, Shield, Truck } from 'lucide-react';

// Navbar Component
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#0f3d2e] shadow-lg' : 'bg-[#0f3d2e]/95'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-gradient-to-br from-amber-100 to-amber-200 p-2 rounded-xl transform group-hover:scale-110 transition-transform duration-300">
              <Leaf className="w-6 h-6 text-[#0f3d2e]" />
            </div>
            <span className="text-2xl font-bold text-amber-50 tracking-tight">Bangoen Dekoratif</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-amber-50 hover:text-amber-200 transition-colors font-medium">Home</a>
            <a href="#shop" className="text-amber-50 hover:text-amber-200 transition-colors font-medium">Shop</a>
            <a href="#about" className="text-amber-50 hover:text-amber-200 transition-colors font-medium">About</a>
            <a href="#blog" className="text-amber-50 hover:text-amber-200 transition-colors font-medium">Blog</a>
            <a href="#contact" className="text-amber-50 hover:text-amber-200 transition-colors font-medium">Contact</a>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-amber-50 hover:text-amber-200 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-amber-50 hover:text-amber-200 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="text-amber-50 hover:text-amber-200 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">3</span>
            </button>
            <button className="text-amber-50 hover:text-amber-200 transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-amber-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0f3d2e] border-t border-amber-900/30">
          <div className="px-4 py-6 space-y-4">
            <a href="#home" className="block text-amber-50 hover:text-amber-200 transition-colors font-medium">Home</a>
            <a href="#shop" className="block text-amber-50 hover:text-amber-200 transition-colors font-medium">Shop</a>
            <a href="#about" className="block text-amber-50 hover:text-amber-200 transition-colors font-medium">About</a>
            <a href="#blog" className="block text-amber-50 hover:text-amber-200 transition-colors font-medium">Blog</a>
            <a href="#contact" className="block text-amber-50 hover:text-amber-200 transition-colors font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Counter Component
const Counter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-[#0f3d2e] via-[#1a5442] to-[#0f3d2e] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeInLeft">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-amber-50 leading-tight">
              Hadirkan Keindahan
              <span className="block text-amber-200">Alam ke Rumah Anda</span>
            </h1>
            <p className="text-lg md:text-xl text-amber-100/90 leading-relaxed max-w-xl">
              Temukan koleksi tanaman hias dan dekorasi alami pilihan untuk menciptakan ruang hidup yang lebih segar dan penuh kehidupan.
            </p>
            <button className="group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              Jelajahi Koleksi
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Image */}
          <div className="relative animate-fadeInRight">
            <div className="bg-gradient-to-br from-amber-100 to-stone-200 rounded-[3rem] p-8 shadow-2xl">
              <div className="aspect-square bg-white rounded-[2rem] flex items-center justify-center overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <Leaf className="w-64 h-64 text-[#0f3d2e] opacity-20" />
                </div>
              </div>
            </div>
            {/* Decorative Badge */}
            <div className="absolute -bottom-6 -right-6 bg-amber-500 text-white p-6 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-300">
              <div className="text-center">
                <div className="text-3xl font-bold">30%</div>
                <div className="text-sm font-medium">OFF</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="bg-[#0a2d20] border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="bg-amber-500/10 p-3 rounded-xl group-hover:bg-amber-500/20 transition-colors">
                <Truck className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h3 className="text-amber-50 font-semibold">Pengiriman Gratis</h3>
                <p className="text-amber-200/70 text-sm">Untuk pembelian di atas Rp500.000</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="bg-amber-500/10 p-3 rounded-xl group-hover:bg-amber-500/20 transition-colors">
                <Shield className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h3 className="text-amber-50 font-semibold">Garansi Segar</h3>
                <p className="text-amber-200/70 text-sm">Tanaman dijamin dalam kondisi prima</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="bg-amber-500/10 p-3 rounded-xl group-hover:bg-amber-500/20 transition-colors">
                <Package className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h3 className="text-amber-50 font-semibold">Kemasan Aman</h3>
                <p className="text-amber-200/70 text-sm">Packing profesional untuk keamanan maksimal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Categories Section
const Categories = () => {
  const categories = [
    {
      title: 'Tanaman Indoor',
      subtitle: 'Untuk ruangan Anda',
      image: 'indoor',
      color: 'from-emerald-100 to-emerald-200'
    },
    {
      title: 'Tanaman Herbal',
      subtitle: 'Segar & berkhasiat',
      image: 'herbal',
      color: 'from-lime-100 to-lime-200'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-stone-50 to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer transform hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-emerald-700 font-medium mb-1">Koleksi Terbaik</p>
                    <h3 className="text-3xl font-bold text-[#0f3d2e] mb-1">{category.title}</h3>
                    <p className="text-emerald-600">{category.subtitle}</p>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <Leaf className="w-16 h-16 text-[#0f3d2e]" />
                  </div>
                </div>
                <button className="mt-4 text-[#0f3d2e] font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Lihat Koleksi
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Product Grid
const ProductGrid = () => {
  const products = [
    { name: 'Monstera Deliciosa', price: 'Rp 125.000', rating: 4.9, image: 'monstera' },
    { name: 'Philodendron Birkin', price: 'Rp 95.000', rating: 4.8, image: 'philodendron' },
    { name: 'Ficus Elastica', price: 'Rp 110.000', rating: 4.7, image: 'ficus' },
    { name: 'Sansevieria Trifasciata', price: 'Rp 75.000', rating: 4.9, image: 'sansevieria' },
    { name: 'Calathea Orbifolia', price: 'Rp 135.000', rating: 4.6, image: 'calathea' },
    { name: 'Pothos Golden', price: 'Rp 65.000', rating: 4.8, image: 'pothos' },
    { name: 'Aglaonema Red', price: 'Rp 145.000', rating: 4.9, image: 'aglaonema' },
    { name: 'ZZ Plant', price: 'Rp 85.000', rating: 4.7, image: 'zz' },
    { name: 'Peace Lily', price: 'Rp 90.000', rating: 4.8, image: 'lily' }
  ];

  const [activeFilter, setActiveFilter] = useState('all');
  const filters = ['Semua Produk', 'Terlaris', 'Terbaru', 'Favorit Pelanggan'];

  return (
    <section id="shop" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f3d2e] mb-4">
            Koleksi Produk Kami
          </h2>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Pilihan tanaman hias berkualitas untuk mempercantik setiap sudut rumah Anda
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter, index) => (
            <button
              key={index}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter || (index === 0 && activeFilter === 'all')
                  ? 'bg-[#0f3d2e] text-white shadow-lg scale-105'
                  : 'bg-white text-[#0f3d2e] hover:bg-emerald-50 border-2 border-emerald-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-square bg-gradient-to-br from-emerald-100 to-stone-100 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Leaf className="w-24 h-24 text-emerald-300 opacity-50 group-hover:scale-125 transition-transform duration-500" />
                </div>
                <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
                  <Heart className="w-5 h-5 text-rose-500" />
                </button>
                <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  BARU
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="font-bold text-[#0f3d2e] mb-2 text-lg group-hover:text-emerald-700 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold text-emerald-900">{product.rating}</span>
                  <span className="text-xs text-emerald-600 ml-1">(120)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-[#0f3d2e]">{product.price}</span>
                  <button className="bg-[#0f3d2e] hover:bg-emerald-800 text-white p-2 rounded-xl transition-all duration-300 transform group-hover:scale-110">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <button className="bg-[#0f3d2e] hover:bg-emerald-800 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
            Lihat Semua Produk
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Education Section
const EducationSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0f3d2e] via-[#1a5442] to-[#0f3d2e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-fadeInLeft">
            <div className="bg-gradient-to-br from-amber-100 to-stone-200 rounded-[3rem] p-8 shadow-2xl">
              <div className="aspect-[4/5] bg-white rounded-[2rem] flex items-center justify-center overflow-hidden">
                <Leaf className="w-48 h-48 text-[#0f3d2e] opacity-20" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 animate-fadeInRight">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-50 leading-tight">
              Tingkatkan Kualitas Hidup dengan Tanaman
            </h2>
            <p className="text-lg text-amber-100/90 leading-relaxed">
              Bergabunglah dengan kami untuk mempelajari cara merawat tanaman Anda agar tumbuh lebih sehat dan subur. Kami menyediakan panduan lengkap mulai dari pemilihan media tanam hingga teknik perawatan harian.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-amber-500/20 p-2 rounded-lg mt-1">
                  <Droplet className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h4 className="text-amber-50 font-semibold mb-1">Teknik Penyiraman Tepat</h4>
                  <p className="text-amber-200/80 text-sm">Pelajari jadwal dan cara penyiraman yang sesuai untuk setiap jenis tanaman</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-amber-500/20 p-2 rounded-lg mt-1">
                  <Sun className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h4 className="text-amber-50 font-semibold mb-1">Pencahayaan Optimal</h4>
                  <p className="text-amber-200/80 text-sm">Kenali kebutuhan cahaya tanaman untuk pertumbuhan maksimal</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-amber-500/20 p-2 rounded-lg mt-1">
                  <Leaf className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h4 className="text-amber-50 font-semibold mb-1">Perawatan Rutin</h4>
                  <p className="text-amber-200/80 text-sm">Tips pemangkasan, pemupukan, dan pencegahan hama</p>
                </div>
              </li>
            </ul>
            <button className="group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
              Pelajari Lebih Lanjut
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Care Steps Section
const CareSteps = () => {
  const steps = [
    {
      icon: Droplet,
      title: 'Kontrol Kelembaban',
      description: 'Pastikan tingkat kelembaban tanah sesuai dengan kebutuhan tanaman. Gunakan spray untuk menciptakan kelembaban udara yang tepat.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Sun,
      title: 'Antisipasi Hama',
      description: 'Rutin periksa daun dan batang tanaman. Gunakan pestisida organik atau metode alami untuk mengatasi hama dengan aman.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Leaf,
      title: 'Pangkas Rutin',
      description: 'Buang daun yang layu atau mati untuk mendorong pertumbuhan baru. Lakukan pemangkasan dengan alat yang steril.',
      color: 'from-emerald-500 to-green-500'
    }
  ];

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f3d2e] mb-4">
            Langkah Merawat Tanaman Anda
          </h2>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Tiga langkah penting untuk menjaga kesehatan dan keindahan tanaman indoor Anda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${step.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <step.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#0f3d2e] mb-4">{step.title}</h3>
              <p className="text-emerald-700 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { value: 500, suffix: '+', label: 'Produk Tersedia' },
    { value: 5000, suffix: '+', label: 'Pelanggan Puas' },
    { value: 10000, suffix: '+', label: 'Pengiriman Sukses' }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-[#0f3d2e] to-[#1a5442]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-amber-300 mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-amber-100 text-lg font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Instagram Gallery
const InstagramGallery = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-stone-50 to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0f3d2e] mb-4">
            Ikuti Kami di Instagram
          </h2>
          <p className="text-lg text-emerald-700">@bangoendekoratif</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="aspect-square bg-gradient-to-br from-emerald-100 to-stone-100 rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
            >
              <div className="w-full h-full flex items-center justify-center relative">
                <Leaf className="w-20 h-20 text-emerald-300 opacity-50" />
                <div className="absolute inset-0 bg-[#0f3d2e]/0 group-hover:bg-[#0f3d2e]/80 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-0 group-hover:scale-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Newsletter Section
const Newsletter = () => {
  return (
    <section className="py-20 bg-[#0f3d2e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
          Dapatkan Penawaran Spesial & Tips Perawatan
        </h2>
        <p className="text-amber-100/90 mb-8 text-lg">
          Berlangganan newsletter kami untuk mendapatkan promo eksklusif dan panduan merawat tanaman
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Email Anda"
            className="flex-1 px-6 py-4 rounded-full border-2 border-amber-300/30 bg-white/10 backdrop-blur-sm text-amber-50 placeholder-amber-200/60 focus:outline-none focus:border-amber-300 transition-colors"
          />
          <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
            Langganan
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-[#0a2d20] text-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-amber-100 to-amber-200 p-2 rounded-xl">
                <Leaf className="w-6 h-6 text-[#0f3d2e]" />
              </div>
              <span className="text-2xl font-bold text-amber-50">Bangoen Dekoratif</span>
            </div>
            <p className="text-amber-200/80 mb-6">
              Hadirkan kesegaran alami ke setiap sudut rumah Anda dengan koleksi tanaman hias pilihan berkualitas tinggi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-amber-500/20 hover:bg-amber-500/30 p-3 rounded-xl transition-colors">
                <Facebook className="w-5 h-5 text-amber-200" />
              </a>
              <a href="#" className="bg-amber-500/20 hover:bg-amber-500/30 p-3 rounded-xl transition-colors">
                <Instagram className="w-5 h-5 text-amber-200" />
              </a>
              <a href="#" className="bg-amber-500/20 hover:bg-amber-500/30 p-3 rounded-xl transition-colors">
                <Youtube className="w-5 h-5 text-amber-200" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-amber-50 font-bold text-lg mb-4">Halaman</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Home</a></li>
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Shop</a></li>
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">About</a></li>
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-amber-50 font-bold text-lg mb-4">Informasi</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Cara Pesan</a></li>
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Panduan Perawatan</a></li>
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="text-amber-200/80 hover:text-amber-200 transition-colors">Syarat & Ketentuan</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-amber-50 font-bold text-lg mb-4">Kontak</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-300 flex-shrink-0 mt-1" />
                <span className="text-amber-200/80">Jl. Tanaman Hias No. 123, Surabaya, Jawa Timur</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <span className="text-amber-200/80">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <span className="text-amber-200/80">hello@bangoendekoratif.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-amber-900/30 pt-8 text-center">
          <p className="text-amber-200/70">
            © 2024 Bangoen Dekoratif. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInLeft {
          animation: fadeInLeft 1s ease-out;
        }

        .animate-fadeInRight {
          animation: fadeInRight 1s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }

        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: #0f3d2e;
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #1a5442;
        }
      `}</style>
      
      <Navbar />
      <HeroSection />
      <Categories />
      <ProductGrid />
      <StatsSection />
      <EducationSection />
      <CareSteps />
      <InstagramGallery />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default App;
