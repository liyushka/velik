import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  TrendingUp,
  Percent,
  Star,
  ShieldCheck,
  Truck,
  Headphones,
  ArrowRight,
  X,
  ShoppingBag,
  Heart,
  CheckCircle2,
} from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import SearchBar from './components/SearchBar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Footer from './components/Footer';
import './App.css';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'AeroMint Urban Cruiser 700C',
    category: 'bikes',
    categoryLabel: 'Велосипеды',
    price: 48900,
    oldPrice: 54900,
    rating: 4.9,
    reviewsCount: 42,
    badge: 'Хит',
    badgeType: 'popular',
    isNew: false,
    isSale: true,
    pastelBg: '#CDEBDD',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    description: 'Лёгкий городской велосипед с алюминиевой рамой, 8-скоростной трансмиссией Shimano и комфортной посадкой для ежедневных поездок.',
    specs: ['Рама: Алюминий 6061', 'Колёса: 28" (700C)', 'Вес: 11.4 кг'],
  },
  {
    id: 2,
    name: 'SkyLine Carbon Road Pro',
    category: 'bikes',
    categoryLabel: 'Велосипеды',
    price: 112000,
    oldPrice: null,
    rating: 5.0,
    reviewsCount: 19,
    badge: 'Новинка',
    badgeType: 'new',
    isNew: true,
    isSale: false,
    pastelBg: '#B9DDF5',
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
    description: 'Шоссейный болид с карбоновой вилкой и аэродинамическим профилем. Создан для максимальной скорости на асфальте.',
    specs: ['Вилка: Карбон T800', 'Трансмиссия: 22 скорости', 'Вес: 8.6 кг'],
  },
  {
    id: 3,
    name: 'Lavender Trail MTB 29"',
    category: 'bikes',
    categoryLabel: 'Велосипеды',
    price: 64500,
    oldPrice: 72000,
    rating: 4.8,
    reviewsCount: 31,
    badge: '-10%',
    badgeType: 'sale',
    isNew: false,
    isSale: true,
    pastelBg: '#DCD5F5',
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80',
    description: 'Горный найнер с воздушной амортизационной вилкой и гидравлическими дисковыми тормозами для уверенного контроля на бездорожье.',
    specs: ['Ход вилки: 100 мм', 'Тормоза: Гидравлика', 'Колёса: 29"'],
  },
  {
    id: 4,
    name: 'SunBeam Gravel Explorer',
    category: 'bikes',
    categoryLabel: 'Велосипеды',
    price: 78900,
    oldPrice: null,
    rating: 4.9,
    reviewsCount: 27,
    badge: 'Новинка',
    badgeType: 'new',
    isNew: true,
    isSale: false,
    pastelBg: '#FFF0B3',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80',
    description: 'Универсальный гравийник для путешествий по асфальту и лесным тропам с креплениями для байкпакинга.',
    specs: ['Покрышки: 40 мм Gravel', 'Рама: Cr-Mo / Alloy', 'Вес: 10.2 кг'],
  },
  {
    id: 5,
    name: 'Кроссовки CloudPace Pastel Run',
    category: 'apparel',
    categoryLabel: 'Одежда и обувь',
    price: 12900,
    oldPrice: 15500,
    rating: 4.9,
    reviewsCount: 64,
    badge: 'Хит',
    badgeType: 'popular',
    isNew: false,
    isSale: true,
    pastelBg: '#F5C9D8',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    description: 'Ультралёгкие беговые и вело-кроссовки с дышащей сеткой и амортизирующей подошвой из пены нового поколения.',
    specs: ['Вес пары: 420 г', 'Мембрана: AirMesh', 'Подошва: EVA Pro'],
  },
  {
    id: 6,
    name: 'Ветровка BreezeShield Ultralight',
    category: 'apparel',
    categoryLabel: 'Одежда и обувь',
    price: 8900,
    oldPrice: null,
    rating: 4.7,
    reviewsCount: 23,
    badge: 'Новинка',
    badgeType: 'new',
    isNew: true,
    isSale: false,
    pastelBg: '#B9DDF5',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    description: 'Ветрозащитная и влагоотталкивающая куртка со светоотражающими вставками. Складывается в собственный нагрудный карман.',
    specs: ['Влагозащита: 5000 мм', 'Светоотражатели: 360°', 'Вес: 145 г'],
  },
  {
    id: 7,
    name: 'Велоджерси AeroSoft Mint',
    category: 'apparel',
    categoryLabel: 'Одежда и обувь',
    price: 6400,
    oldPrice: 7900,
    rating: 4.8,
    reviewsCount: 38,
    badge: '-19%',
    badgeType: 'sale',
    isNew: false,
    isSale: true,
    pastelBg: '#CDEBDD',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    description: 'Анатомическое велоджерси из итальянской микрофибры с тремя задними карманами и силиконовой фиксацией по нижнему краю.',
    specs: ['Защита от УФ: UPF 50+', 'Карманы: 3 + 1 на молнии', 'Крой: Slim Fit'],
  },
  {
    id: 8,
    name: 'Велотуфли VeloLock Carbon Fit',
    category: 'apparel',
    categoryLabel: 'Одежда и обувь',
    price: 16800,
    oldPrice: null,
    rating: 4.9,
    reviewsCount: 15,
    badge: 'Новинка',
    badgeType: 'new',
    isNew: true,
    isSale: false,
    pastelBg: '#DCD5F5',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    description: 'Жёсткая композитная подошва для максимальной передачи усилия на педали и точная регулировка посадки системой BOA.',
    specs: ['Стандарт: SPD-SL / Look', 'Фиксация: 2 диска BOA', 'Вентиляция: 12 каналов'],
  },
  {
    id: 9,
    name: 'Шлем AeroSafe MIPS Pastel',
    category: 'accessories',
    categoryLabel: 'Аксессуары',
    price: 9500,
    oldPrice: 11200,
    rating: 5.0,
    reviewsCount: 53,
    badge: 'Хит',
    badgeType: 'popular',
    isNew: false,
    isSale: true,
    pastelBg: '#F5C9D8',
    image: 'https://images.unsplash.com/photo-1557803175-2f8c3c270b37?auto=format&fit=crop&w=800&q=80',
    description: 'Ультралёгкий шлем с технологией защиты от вращательных ударов MIPS, магнитной застёжкой Fidlock и 18 вентиляционными отверстиями.',
    specs: ['Система: MIPS', 'Вес: 240 г', 'Сертификат: CE EN1078'],
  },
  {
    id: 10,
    name: 'Велокомпьютер GPS NavPro X2',
    category: 'accessories',
    categoryLabel: 'Аксессуары',
    price: 14200,
    oldPrice: null,
    rating: 4.8,
    reviewsCount: 29,
    badge: 'Новинка',
    badgeType: 'new',
    isNew: true,
    isSale: false,
    pastelBg: '#FFF0B3',
    image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=800&q=80',
    description: 'Компактный велокомпьютер с контрастным дисплеем, навигацией по трекам, поддержкой ANT+/BLE датчиков и автономностью 30 часов.',
    specs: ['Автономность: 30 ч', 'Защита: IPX7', 'Спутники: GPS/GLONASS'],
  },
  {
    id: 11,
    name: 'Фонарь LumenBeam 1200 USB-C',
    category: 'accessories',
    categoryLabel: 'Аксессуары',
    price: 4200,
    oldPrice: 5100,
    rating: 4.7,
    reviewsCount: 47,
    badge: '-18%',
    badgeType: 'sale',
    isNew: false,
    isSale: true,
    pastelBg: '#B9DDF5',
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
    description: 'Мощная передняя фара с чёткой светотеневой границей, не слепящей встречный поток, и быстрой зарядкой по USB-C.',
    specs: ['Яркость: 1200 Люмен', 'Корпус: Анодированный алюминий', 'Режимы: 5'],
  },
  {
    id: 12,
    name: 'Термофляга HydroChill 750 мл',
    category: 'accessories',
    categoryLabel: 'Аксессуары',
    price: 2100,
    oldPrice: null,
    rating: 4.9,
    reviewsCount: 81,
    badge: 'Хит',
    badgeType: 'popular',
    isNew: false,
    isSale: false,
    pastelBg: '#CDEBDD',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description: 'Двухслойная спортивная фляга без BPA, сохраняющая прохладу напитка до 4 часов даже в жаркую летнюю погоду.',
    specs: ['Объём: 750 мл', 'Материал: Пищевой полимер BPA-Free', 'Клапан: Самозакрывающийся'],
  },
];

const REVIEWS = [
  {
    id: 1,
    author: 'Алина Каримова',
    role: 'Городской райдер',
    rating: 5,
    avatarBg: '#F5C9D8',
    initials: 'АК',
    product: 'AeroMint Urban Cruiser 700C',
    text: 'Влюбилась в этот велосипед с первого взгляда! Невероятно лёгкий ход, эстетичный мятный оттенок и идеальная сборка из коробки. Доставили на следующий день.',
  },
  {
    id: 2,
    author: 'Тимур Рахимов',
    role: 'Шоссейный велоспорт',
    rating: 5,
    avatarBg: '#B9DDF5',
    initials: 'ТР',
    product: 'Шлем AeroSafe MIPS Pastel',
    text: 'Лучший сервис среди спортивных магазинов. Помогли подобрать размер шлема и велотуфель по телефону. На голове сидит невесомо, вентиляция на высоте.',
  },
  {
    id: 3,
    author: 'Мадина Садыкова',
    role: 'Любитель трейлов',
    rating: 5,
    avatarBg: '#DCD5F5',
    initials: 'МС',
    product: 'Lavender Trail MTB 29"',
    text: 'Катаюсь каждые выходные по горным тропам. Гидравлика работает безупречно, а вилка мягко отрабатывает все камни. Отдельное спасибо за подарок-флягу к заказу!',
  },
];

function App() {
  // Состояние корзины с сохранением в localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('velik_dokoni_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Состояние избранного с сохранением в localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('velik_dokoni_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI состояния модальных окон
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Состояния поиска, фильтрации и сортировки
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTag, setActiveTag] = useState('all'); // all | popular | new | sale
  const [sortBy, setSortBy] = useState('default'); // default | price-asc | price-desc | rating

  useEffect(() => {
    try {
      localStorage.setItem('velik_dokoni_cart', JSON.stringify(cart));
    } catch (err) {
      console.error('Ошибка сохранения корзины:', err);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('velik_dokoni_wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Ошибка сохранения избранного:', err);
    }
  }, [wishlist]);

  const showToast = (text) => {
    setToastMessage(text);
    setTimeout(() => {
      setToastMessage((prev) => (prev === text ? null : prev));
    }, 2800);
  };

  // Добавление в корзину
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    showToast(`«${product.name}» добавлен в корзину`);
  };

  // Изменение количества товара в корзине
  const handleUpdateQuantity = (productId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Удаление из корзины
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Очистка корзины после оформления
  const handleClearCart = () => {
    setCart([]);
  };

  // Переключение избранного
  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Удалено из избранного`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToast(`«${product.name}» в избранном`);
        return [...prev, product];
      }
    });
  };

  // Быстрый переход к категории и скролл к каталогу
  const handleSelectCategoryAndScroll = (category, tag = 'all') => {
    setSelectedCategory(category);
    setActiveTag(tag);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Фильтрация и сортировка товаров
  const filteredProducts = useMemo(() => {
    let list = [...INITIAL_PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((item) => item.category === selectedCategory);
    }

    if (activeTag === 'popular') {
      list = list.filter((item) => item.badgeType === 'popular' || item.rating >= 4.9);
    } else if (activeTag === 'new') {
      list = list.filter((item) => item.isNew);
    } else if (activeTag === 'sale') {
      list = list.filter((item) => item.isSale);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [selectedCategory, activeTag, searchQuery, sortBy]);

  // Тематические подборки
  const popularProducts = useMemo(
    () => INITIAL_PRODUCTS.filter((p) => p.badgeType === 'popular').slice(0, 4),
    []
  );
  const newProducts = useMemo(
    () => INITIAL_PRODUCTS.filter((p) => p.isNew).slice(0, 4),
    []
  );
  const saleProducts = useMemo(
    () => INITIAL_PRODUCTS.filter((p) => p.isSale).slice(0, 4),
    []
  );

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-wrapper">
      <Header
        cartCount={totalCartItems}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSelectCategory={handleSelectCategoryAndScroll}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
        }}
      />

      <main className="main-content">
        <Hero
          onExploreClick={() => handleSelectCategoryAndScroll('all', 'all')}
          onNewArrivalsClick={() => handleSelectCategoryAndScroll('all', 'new')}
        />

        {/* Преимущества бренда */}
        <section className="features-strip container">
          <div className="feature-pill" style={{ backgroundColor: '#CDEBDD' }}>
            <Truck size={22} />
            <div>
              <strong>Бесплатная доставка</strong>
              <span>При заказе от 15 000 ₽</span>
            </div>
          </div>
          <div className="feature-pill" style={{ backgroundColor: '#B9DDF5' }}>
            <ShieldCheck size={22} />
            <div>
              <strong>Гарантия 3 года</strong>
              <span>На все рамы и комплектующие</span>
            </div>
          </div>
          <div className="feature-pill" style={{ backgroundColor: '#FFF0B3' }}>
            <Sparkles size={22} />
            <div>
              <strong>Нулевое ТО в подарок</strong>
              <span>Профессиональная настройка</span>
            </div>
          </div>
          <div className="feature-pill" style={{ backgroundColor: '#DCD5F5' }}>
            <Headphones size={22} />
            <div>
              <strong>Поддержка райдеров</strong>
              <span>Консультации 7 дней в неделю</span>
            </div>
          </div>
        </section>

        {/* Каталог категорий */}
        <CategorySection
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => handleSelectCategoryAndScroll(cat, 'all')}
        />

        {/* Основной интерактивный каталог с поиском, фильтрами и сортировкой */}
        <section id="catalog" className="catalog-section container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Коллекция 2026</span>
              <h2 className="section-title">Каталог товаров Velik Dokoni</h2>
            </div>
            <p className="section-subtitle">
              Найдено товаров: <strong>{filteredProducts.length}</strong>
            </p>
          </div>

          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            activeTag={activeTag}
            onTagChange={setActiveTag}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setActiveTag('all');
              setSortBy('default');
            }}
          />

          {filteredProducts.length > 0 ? (
            <motion.div layout className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.some((item) => item.id === product.id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </motion.div>
          ) : (
            <div className="empty-catalog-state">
              <div className="empty-icon-circle">🔍</div>
              <h3>По вашему запросу ничего не найдено</h3>
              <p>Попробуйте изменить параметры поиска или сбросить активные фильтры.</p>
              <button
                className="btn-primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setActiveTag('all');
                  setSortBy('default');
                }}
              >
                Сбросить все фильтры
              </button>
            </div>
          )}
        </section>

        {/* Рекламный двойной пастельный баннер */}
        <section className="promo-banners container">
          <motion.div
            whileHover={{ y: -4 }}
            className="promo-card"
            style={{ backgroundColor: '#F5C9D8' }}
          >
            <div className="promo-content">
              <span className="promo-tag">Весенний дроп</span>
              <h3>Скидка 15% на экипировку при покупке любого велосипеда</h3>
              <p>Шлемы, джерси и велотуфли в нежных пастельных расцветках.</p>
              <button
                className="btn-dark"
                onClick={() => handleSelectCategoryAndScroll('apparel', 'all')}
              >
                Выбрать экипировку <ArrowRight size={16} />
              </button>
            </div>
            <div className="promo-visual-badge">15% OFF</div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="promo-card"
            style={{ backgroundColor: '#B9DDF5' }}
          >
            <div className="promo-content">
              <span className="promo-tag">Бесплатный сервис</span>
              <h3>Веломастерская и сезонное ТО в Velik Dokoni</h3>
              <p>Подготовим ваш байк к новым маршрутам за 24 часа.</p>
              <button
                className="btn-dark"
                onClick={() => handleSelectCategoryAndScroll('accessories', 'all')}
              >
                Смотреть аксессуары <ArrowRight size={16} />
              </button>
            </div>
            <div className="promo-visual-badge">PRO CARE</div>
          </motion.div>
        </section>

        {/* Популярные товары */}
        <section id="popular" className="showcase-section container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow" style={{ backgroundColor: '#FFF0B3' }}>
                <TrendingUp size={14} /> Выбор покупателей
              </span>
              <h2 className="section-title">Популярные товары</h2>
            </div>
            <button
              className="btn-link"
              onClick={() => handleSelectCategoryAndScroll('all', 'popular')}
            >
              Смотреть все <ArrowRight size={16} />
            </button>
          </div>
          <div className="products-grid">
            {popularProducts.map((product) => (
              <ProductCard
                key={`pop-${product.id}`}
                product={product}
                isWishlisted={wishlist.some((item) => item.id === product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Новинки */}
        <section id="new-arrivals" className="showcase-section container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow" style={{ backgroundColor: '#CDEBDD' }}>
                <Sparkles size={14} /> Свежие поступления
              </span>
              <h2 className="section-title">Новинки сезона</h2>
            </div>
            <button
              className="btn-link"
              onClick={() => handleSelectCategoryAndScroll('all', 'new')}
            >
              Все новинки <ArrowRight size={16} />
            </button>
          </div>
          <div className="products-grid">
            {newProducts.map((product) => (
              <ProductCard
                key={`new-${product.id}`}
                product={product}
                isWishlisted={wishlist.some((item) => item.id === product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Специальные предложения */}
        <section id="special-offers" className="showcase-section container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow" style={{ backgroundColor: '#F5C9D8' }}>
                <Percent size={14} /> Выгодные цены
              </span>
              <h2 className="section-title">Специальные предложения</h2>
            </div>
            <button
              className="btn-link"
              onClick={() => handleSelectCategoryAndScroll('all', 'sale')}
            >
              Все акции <ArrowRight size={16} />
            </button>
          </div>
          <div className="products-grid">
            {saleProducts.map((product) => (
              <ProductCard
                key={`sale-${product.id}`}
                product={product}
                isWishlisted={wishlist.some((item) => item.id === product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Отзывы покупателей */}
        <section id="reviews" className="reviews-section container">
          <div className="section-header centered">
            <span className="section-eyebrow" style={{ backgroundColor: '#DCD5F5' }}>
              Сообщество Velik Dokoni
            </span>
            <h2 className="section-title">Отзывы наших покупателей</h2>
            <p className="section-subtitle">
              Более 2 400 счастливых райдеров уже выбрали эстетику и комфорт
            </p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <motion.div
                key={review.id}
                whileHover={{ y: -5 }}
                className="review-card"
              >
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <p className="review-text">«{review.text}»</p>
                <div className="review-product-tag">Покупка: {review.product}</div>
                <div className="review-author">
                  <div
                    className="review-avatar"
                    style={{ backgroundColor: review.avatarBg }}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <strong>{review.author}</strong>
                    <span>{review.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer onSelectCategory={handleSelectCategoryAndScroll} />

      {/* Выдвижная корзина */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* Выдвижное избранное */}
      <Wishlist
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlist}
        onRemove={(id) =>
          setWishlist((prev) => prev.filter((item) => item.id !== id))
        }
        onMoveToCart={(product) => {
          handleAddToCart(product);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
      />

      {/* Модальное окно быстрого просмотра товара */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="quick-view-modal"
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedProduct(null)}
                aria-label="Закрыть"
              >
                <X size={20} />
              </button>

              <div
                className="quick-view-image-box"
                style={{ backgroundColor: selectedProduct.pastelBg }}
              >
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>

              <div className="quick-view-details">
                <span className="qv-category">{selectedProduct.categoryLabel}</span>
                <h3>{selectedProduct.name}</h3>
                <div className="qv-rating">
                  <Star size={16} fill="#F59E0B" color="#F59E0B" />
                  <span>{selectedProduct.rating}</span>
                  <span className="qv-reviews">({selectedProduct.reviewsCount} отзывов)</span>
                </div>

                <div className="qv-price-row">
                  <span className="qv-price">
                    {selectedProduct.price.toLocaleString('ru-RU')} ₽
                  </span>
                  {selectedProduct.oldPrice && (
                    <span className="qv-old-price">
                      {selectedProduct.oldPrice.toLocaleString('ru-RU')} ₽
                    </span>
                  )}
                </div>

                <p className="qv-desc">{selectedProduct.description}</p>

                <div className="qv-specs">
                  {selectedProduct.specs.map((spec, idx) => (
                    <span key={idx} className="qv-spec-pill">
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="qv-actions">
                  <button
                    className="btn-primary qv-add-btn"
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                  >
                    <ShoppingBag size={18} /> Добавить в корзину
                  </button>
                  <button
                    className={`btn-wishlist-icon ${
                      wishlist.some((i) => i.id === selectedProduct.id) ? 'active' : ''
                    }`}
                    onClick={() => handleToggleWishlist(selectedProduct)}
                    aria-label="В избранное"
                  >
                    <Heart
                      size={20}
                      fill={
                        wishlist.some((i) => i.id === selectedProduct.id)
                          ? '#E11D48'
                          : 'none'
                      }
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Всплывающее уведомление (Toast) */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="toast-notification"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
          >
            <CheckCircle2 size={18} color="#10B981" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;