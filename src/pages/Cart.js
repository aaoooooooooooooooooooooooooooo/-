// src/pages/Cart.js
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import LazyImage from '../components/LazyImage/LazyImage';
import './Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <h2>购物车是空的</h2>
          <p>去挑选一些商品吧</p>
          <Link to="/" className="continue-shopping">
            继续购物
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>购物车</h1>
      
      <div className="cart-items">
        {cart.items.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-image">
              <LazyImage src={item.image} alt={item.name} />
            </div>
            
            <div className="item-info">
              <h3>{item.name}</h3>
              <p className="item-price">¥{item.price}</p>
            </div>
            
            <div className="item-quantity">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            
            <div className="item-total">
              ¥{item.price * item.quantity}
            </div>
            
            <div className="item-remove">
              <button 
                onClick={() => removeFromCart(item.id)}
                className="remove-btn"
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="summary-header">
          <h2>订单摘要</h2>
          <button 
            onClick={clearCart}
            className="clear-cart"
          >
            清空购物车
          </button>
        </div>
        
        <div className="summary-details">
          <div className="summary-row">
            <span>商品总数</span>
            <span>{cart.itemCount}</span>
          </div>
          <div className="summary-row">
            <span>商品总价</span>
            <span>¥{cart.total}</span>
          </div>
          <div className="summary-row shipping">
            <span>运费</span>
            <span>¥{cart.total >= 200 ? 0 : 10}</span>
          </div>
          <div className="summary-row total">
            <span>总计</span>
            <span>¥{cart.total + (cart.total >= 200 ? 0 : 10)}</span>
          </div>
        </div>
        
        <div className="checkout-btn">
          <button onClick={() => navigate('/order')}>去结账</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;