import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bike,
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';

const Header = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category, tag = 'all') => {
    onSelectCategory(category, tag);
    setMobileMenuOpen(false);
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickSearchSubmit = (e) => {
    e.preventDefault();
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Логотип бренда */}
        <button
          type="button"
          className="brand-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="brand-logo-badge">
            <Bike size={22} strokeWidth={2.3} />
          </span>
          <span>Velik Dokoni</span>
        </button>

        {/* Десктопная навигация */}
        <nav className="header-nav" aria-label="Основная навигация">
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavClick('bikes', 'all')}
          >
            Велосипеды
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavClick('apparel', 'all')}
          >
            Одежда и обувь
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavClick('accessories', 'all')}
          >
            Аксессуары
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => scrollToSection('special-offers')}
          >
            Акции
          </button>
          <button
            type="button"
            className="nav-link-btn"
            onClick={() => scrollToSection('reviews')}
          >
            Отзывы
          </button>
        </nav>

        {/* Поиск и кнопки действий */}
        <div className="header-actions">
          <form
            className="header-search-mini"
            onSubmit={handleQuickSearchSubmit}
          >
            <Search size={16} />
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Поиск товаров"
            />
          </form>

          <button
            type="button"
            className="icon-action-btn"
            onClick={onOpenWishlist}
            aria-label="Открыть избранное"
            title="Избранное"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="action-badge">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            className="icon-action-btn cart-btn"
            onClick={onOpenCart}
            aria-label="Открыть корзину"
            title="Корзина"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="action-badge">{cartCount}</span>
            )}
          </button>

          <button
            type="button"
            className="icon-action-btn mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Меню"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Мобильное выпадающее меню */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => handleNavClick('all', 'all')}
            >
              Весь каталог
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => handleNavClick('bikes', 'all')}
            >
              Велосипеды
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => handleNavClick('apparel', 'all')}
            >
              Спортивная одежда и обувь
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => handleNavClick('accessories', 'all')}
            >
              Аксессуары
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => scrollToSection('special-offers')}
            >
              Специальные предложения
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => scrollToSection('reviews')}
            >
              Отзывы покупателей
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;