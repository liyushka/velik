import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';

const Wishlist = ({ isOpen, onClose, items, onRemove, onMoveToCart }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Список избранного"
          >
            {/* Шапка избранного */}
            <div className="drawer-header">
              <div className="drawer-title-group">
                <Heart size={22} color="#E11D48" fill="#E11D48" />
                <h3>Избранное ({items.length})</h3>
              </div>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={onClose}
                aria-label="Закрыть избранное"
              >
                <X size={18} />
              </button>
            </div>

            {/* Список сохранённых товаров */}
            <div className="drawer-body">
              {items.length === 0 ? (
                <div className="drawer-empty">
                  <div
                    className="drawer-empty-icon"
                    style={{ backgroundColor: '#F5C9D8' }}
                  >
                    <Heart size={28} />
                  </div>
                  <h4 style={{ marginBottom: '6px', color: '#1E242B' }}>
                    Список избранного пуст
                  </h4>
                  <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                    Нажимайте на сердечко в карточках товаров, чтобы сохранить их
                    на будущее.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={onClose}
                  >
                    Смотреть каталог
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="drawer-item-card"
                  >
                    <div
                      className="drawer-item-img"
                      style={{ backgroundColor: item.pastelBg || '#F6F4EF' }}
                    >
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="drawer-item-info">
                      <h4>{item.name}</h4>
                      <div className="drawer-item-price">
                        {item.price.toLocaleString('ru-RU')} ₽
                      </div>

                      <button
                        type="button"
                        className="add-to-cart-btn"
                        style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                        onClick={() => onMoveToCart(item)}
                      >
                        <ShoppingBag size={14} />
                        <span>В корзину</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      className="drawer-remove-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label="Удалить из избранного"
                      title="Удалить"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Wishlist;