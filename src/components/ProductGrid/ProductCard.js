// src/components/ProductGrid/ProductCard.js
import React, { forwardRef } from 'react';
import LazyImage from '../LazyImage/LazyImage';
import { useCart } from '../../context/CartContext';

const ProductCard = forwardRef(({ product }, ref) => {
  const { addToCart } = useCart();
  return (
    <div 
      className="product-card" 
      ref={ref}
      onClick={() => window.location.href = `/detail/${product.id}`}
    >
      <div className="product-image">
        <LazyImage
          src={product.image}
          alt={product.name}
          width="100%"
          height="200px"
        />
        {product.discount > 0 && (
          <span className="discount-badge">-{product.discount}%</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        
        <div className="product-price">
          <span className="current-price">¥{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">¥{product.originalPrice}</span>
          )}
        </div>
        
        <div className="product-rating">
          <span className="stars">{"★".repeat(Math.floor(product.rating))}</span>
          <span className="rating-number">{product.rating}</span>
          <span className="review-count">({product.reviewCount})</span>
        </div>
        
        <button 
          className="add-to-cart-btn"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
            console.log('添加到购物车:', product.id);
            // 添加成功动画
            const button = e.currentTarget;
            button.classList.add('added');
            setTimeout(() => {
              button.classList.remove('added');
            }, 1000);
          }}
        >
          <span className="btn-text">加入购物车</span>
          <span className="btn-success">✓ 已添加</span>
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;