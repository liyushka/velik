import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Award } from 'lucide-react';

const Hero = ({ onExploreClick, onNewArrivalsClick }) => {
  return (
    <section className="hero-section">
      <div className="container">
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Левая текстовая колонка */}
          <div className="hero-content">
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              <Sparkles size={16} />
              <span>Новая коллекция Velik Dokoni 2026</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Лёгкость движения и эстетика в каждой поездке
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              Современные городские, шоссейные и горные велосипеды, технологичная
              экипировка и продуманные аксессуары для тех, кто ценит стиль и свободу.
            </motion.p>

            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <button
                type="button"
                className="btn-primary"
                onClick={onExploreClick}
              >
                Перейти в каталог <ArrowRight size={18} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={onNewArrivalsClick}
              >
                Новинки сезона
              </button>
            </motion.div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <strong>120+</strong>
                <span>Моделей байков</span>
              </div>
              <div className="hero-stat-item">
                <strong>2 400+</strong>
                <span>Довольных райдеров</span>
              </div>
              <div className="hero-stat-item">
                <strong>3 года</strong>
                <span>Официальной гарантии</span>
              </div>
            </div>
          </div>

          {/* Правая визуальная колонка */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=85"
                alt="Городской велосипед Velik Dokoni"
              />
            </div>

            <motion.div
              className="hero-floating-card"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="hero-floating-dot">
                <Award size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>
                  Сборка и настройка 0 ₽
                </strong>
                <span style={{ fontSize: '0.78rem', color: '#5A6472' }}>
                  Готов к поездке сразу после доставки
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;