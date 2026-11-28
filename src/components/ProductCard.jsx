import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';

const ProductCard = ({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="product-card"
    >
      {/* Область изображения на пастельном фоне */}
      <div
        className="product-image-area"
        style={{ backgroundColor: product.pastelBg || '#F6F4EF' }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={() => onQuickView(product)}
          style={{ cursor: 'pointer' }}
        />

        {product.badge && (
          <span className={`product-badge ${product.badgeType || ''}`}>
            {product.badge}
          </span>
        )}

        <div className="product-card-actions-overlay">
          <button
            type="button"
            className={`card-circle-btn ${isWishlisted ? 'wishlisted' : ''}`}
            onClick={() => onToggleWishlist(product)}
            aria-label={
              isWishlisted ? 'Удалить из избранного' : 'Добавить в избранное'
            }
            title={isWishlisted ? 'В избранном' : 'В избранное'}
          >
            <Heart
              size={17}
              fill={isWishlisted ? '#E11D48' : 'none'}
              color={isWishlisted ? '#E11D48' : 'currentColor'}
            />
          </button>

          <button
            type="button"
            className="card-circle-btn"
            onClick={() => onQuickView(product)}
            aria-label="Быстрый просмотр"
            title="Быстрый просмотр"
          >
            <Eye size={17} />
          </button>
        </div>
      </div>

      {/* Информационная часть карточки */}
      <div className="product-info">
        <div className="product-meta-top">
          <span className="product-category-label">{product.categoryLabel}</span>
          <span className="product-rating">
            <Star size={14} fill="#F59E0B" color="#F59E0B" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3
          className="product-title"
          onClick={() => onQuickView(product)}
        >
          {product.name}
        </h3>

        <p className="product-short-desc">{product.description}</p>

        <div className="product-bottom-row">
          <div className="product-price-block">
            {product.oldPrice && (
              <span className="product-old-price">
                {product.oldPrice.toLocaleString('ru-RU')} ₽
              </span>
            )}
            <span className="product-price">
              {product.price.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <button
            type="button"
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingBag size={16} />
            <span>В корзину</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;