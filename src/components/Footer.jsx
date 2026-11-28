import React, { useState } from 'react';
import {
  Bike,
  Send,
  Instagram,
  Youtube,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

const Footer = ({ onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Колонка бренда */}
          <div>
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

            <p className="footer-brand-desc">
              Современный магазин велосипедов, спортивной экипировки и
              аксессуаров. Эстетика движения, комфорт и надёжность в каждой
              детали.
            </p>

            <div className="footer-socials">
              <a
                href="#telegram"
                className="social-pill"
                onClick={(e) => e.preventDefault()}
                aria-label="Telegram"
              >
                <Send size={17} />
              </a>
              <a
                href="#instagram"
                className="social-pill"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="#youtube"
                className="social-pill"
                onClick={(e) => e.preventDefault()}
                aria-label="YouTube"
              >
                <Youtube size={17} />
              </a>
            </div>
          </div>

          {/* Навигация по каталогу */}
          <div className="footer-col">
            <h4>Каталог</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('bikes', 'all')}
                >
                  Велосипеды
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('apparel', 'all')}
                >
                  Спортивная одежда и обувь
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('accessories', 'all')}
                >
                  Аксессуары и шлемы
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('all', 'new')}
                >
                  Новинки 2026
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('all', 'sale')}
                >
                  Специальные предложения
                </button>
              </li>
            </ul>
          </div>

          {/* Клиентам */}
          <div className="footer-col">
            <h4>Покупателям</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('popular')}
                >
                  Популярные модели
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('reviews')}
                >
                  Отзывы райдеров
                </button>
              </li>
              <li>
                <a href="#delivery" onClick={(e) => e.preventDefault()}>
                  Доставка и оплата
                </a>
              </li>
              <li>
                <a href="#warranty" onClick={(e) => e.preventDefault()}>
                  Гарантия и велосервис
                </a>
              </li>
            </ul>
          </div>

          {/* Контакты и подписка */}
          <div className="footer-col">
            <h4>Будьте в курсе новинок</h4>
            <p style={{ fontSize: '0.88rem', color: '#5A6472' }}>
              Подпишитесь и получите промокод на 1 000 ₽ на первый заказ.
            </p>

            {subscribed ? (
              <div
                style={{
                  marginTop: '12px',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  backgroundColor: '#CDEBDD',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={18} />
                <span>Вы подписаны! Промокод: DOKONI1000</span>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  placeholder="Ваш e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Ваш e-mail для рассылки"
                />
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '11px 18px' }}
                >
                  ОК
                </button>
              </form>
            )}

            <div
              style={{
                marginTop: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.86rem',
                color: '#5A6472',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} /> +998 (71) 200-45-80
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} /> hello@velikdokoni.uz
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} /> г. Ташкент, ул. Амира Темура, 48
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Velik Dokoni. Все права защищены.</span>
          <span>Политика конфиденциальности • Публичная оферта</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;