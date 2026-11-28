import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const Cart = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
  onClearCart,
}) => {
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryCost = subtotal === 0 || subtotal >= 15000 ? 0 : 600;
  const totalAmount = subtotal + deliveryCost;

  const handleCheckout = () => {
    setOrderSubmitted(true);
    setTimeout(() => {
      onClearCart();
    }, 400);
  };

  const handleCloseDrawer = () => {
    setOrderSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseDrawer}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Корзина покупок"
          >
            {/* Шапка корзины */}
            <div className="drawer-header">
              <div className="drawer-title-group">
                <ShoppingBag size={22} />
                <h3>Корзина ({totalCount})</h3>
              </div>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={handleCloseDrawer}
                aria-label="Закрыть корзину"
              >
                <X size={18} />
              </button>
            </div>

            {/* Тело корзины */}
            <div className="drawer-body">
              {orderSubmitted ? (
                <motion.div
                  className="checkout-success-box"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  <CheckCircle2
                    size={48}
                    color="#059669"
                    style={{ margin: '0 auto 12px' }}
                  />
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>
                    Заказ успешно оформлен!
                  </h4>
                  <p style={{ fontSize: '0.92rem', marginBottom: '18px' }}>
                    Спасибо за выбор <strong>Velik Dokoni</strong>. Менеджер
                    свяжется с вами в течение 15 минут для подтверждения доставки.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleCloseDrawer}
                  >
                    Вернуться в магазин
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="drawer-empty">
                  <div className="drawer-empty-icon">
                    <ShoppingBag size={28} />
                  </div>
                  <h4 style={{ marginBottom: '6px', color: '#1E242B' }}>
                    В корзине пока пусто
                  </h4>
                  <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                    Добавьте велосипед, экипировку или аксессуары из каталога.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleCloseDrawer}
                  >
                    Перейти к покупкам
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
                        {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                      </div>

                      <div className="qty-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label="Уменьшить количество"
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label="Увеличить количество"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="drawer-remove-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label="Удалить товар"
                      title="Удалить"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Итоговый блок */}
            {!orderSubmitted && items.length > 0 && (
              <div className="drawer-footer">
                <div className="cart-summary-row">
                  <span>Товары ({totalCount} шт.)</span>
                  <span>{subtotal.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="cart-summary-row">
                  <span>Доставка</span>
                  <span>
                    {deliveryCost === 0
                      ? 'Бесплатно'
                      : `${deliveryCost.toLocaleString('ru-RU')} ₽`}
                  </span>
                </div>
                <div className="cart-summary-total">
                  <span>Итого</span>
                  <span>{totalAmount.toLocaleString('ru-RU')} ₽</span>
                </div>

                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={handleCheckout}
                >
                  Оформить заказ <ArrowRight size={18} />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Cart;