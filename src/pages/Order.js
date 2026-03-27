// src/pages/Order.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Order.css';

const Order = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('alipay');
  
  // 计算订单总金额
  const shippingFee = cart.total >= 200 ? 0 : 10;
  const totalAmount = cart.total + shippingFee;
  
  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 提交订单
  const handleSubmitOrder = async () => {
    // 验证表单
    if (!shippingInfo.name || !shippingInfo.phone || !shippingInfo.address) {
      alert('请填写完整的收货信息');
      return;
    }
    
    try {
      // 创建订单数据
      const orderData = {
        orderId: 'ORD' + Date.now(),
        items: cart.items,
        totalAmount: totalAmount,
        shippingFee: shippingFee,
        shippingInfo: shippingInfo,
        paymentMethod: paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      // 保存订单到本地存储（模拟后端）
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.unshift(orderData);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      // 清空购物车
      clearCart();
      
      // 跳转到支付页面
      navigate('/payment', {
        state: {
          orderId: orderData.orderId,
          amount: totalAmount,
          paymentMethod: paymentMethod
        }
      });
      
    } catch (error) {
      console.error('创建订单失败:', error);
      alert('创建订单失败，请稍后重试');
    }
  };
  
  // 返回购物车
  const handleBackToCart = () => {
    navigate('/cart');
  };
  
  return (
    <div className="order-page">
      <h1>确认订单</h1>
      
      {/* 收货信息 */}
      <div className="shipping-section">
        <h2>收货信息</h2>
        <div className="form-group">
          <label>收货人姓名</label>
          <input
            type="text"
            name="name"
            value={shippingInfo.name}
            onChange={handleInputChange}
            placeholder="请输入收货人姓名"
          />
        </div>
        
        <div className="form-group">
          <label>手机号码</label>
          <input
            type="tel"
            name="phone"
            value={shippingInfo.phone}
            onChange={handleInputChange}
            placeholder="请输入手机号码"
          />
        </div>
        
        <div className="form-group">
          <label>收货地址</label>
          <textarea
            name="address"
            value={shippingInfo.address}
            onChange={handleInputChange}
            placeholder="请输入详细地址"
            rows="3"
          ></textarea>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>城市</label>
            <input
              type="text"
              name="city"
              value={shippingInfo.city}
              onChange={handleInputChange}
              placeholder="请输入城市"
            />
          </div>
          
          <div className="form-group">
            <label>邮编</label>
            <input
              type="text"
              name="zipCode"
              value={shippingInfo.zipCode}
              onChange={handleInputChange}
              placeholder="请输入邮编"
            />
          </div>
        </div>
      </div>
      
      {/* 商品信息 */}
      <div className="order-items-section">
        <h2>商品信息</h2>
        <div className="order-items">
          {cart.items.map(item => (
            <div key={item.id} className="order-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="item-info">
                <h3>{item.name}</h3>
                <div className="item-price">¥{item.price}</div>
              </div>
              <div className="item-quantity">x{item.quantity}</div>
              <div className="item-total">¥{item.price * item.quantity}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* 支付方式 */}
      <div className="payment-section">
        <h2>支付方式</h2>
        <div className="payment-methods">
          <label className="payment-option">
            <input
              type="radio"
              name="paymentMethod"
              value="alipay"
              checked={paymentMethod === 'alipay'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span className="payment-label">支付宝支付</span>
          </label>
          
          <label className="payment-option">
            <input
              type="radio"
              name="paymentMethod"
              value="wechat"
              checked={paymentMethod === 'wechat'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span className="payment-label">微信支付</span>
          </label>
        </div>
      </div>
      
      {/* 订单摘要 */}
      <div className="order-summary">
        <h2>订单摘要</h2>
        <div className="summary-row">
          <span>商品总价</span>
          <span>¥{cart.total}</span>
        </div>
        <div className="summary-row">
          <span>运费</span>
          <span>{shippingFee === 0 ? '免运费' : `¥${shippingFee}`}</span>
        </div>
        <div className="summary-row total">
          <span>订单总价</span>
          <span className="total-amount">¥{totalAmount}</span>
        </div>
      </div>
      
      {/* 操作按钮 */}
      <div className="order-actions">
        <button className="back-btn" onClick={handleBackToCart}>
          返回购物车
        </button>
        <button className="submit-btn" onClick={handleSubmitOrder}>
          提交订单
        </button>
      </div>
    </div>
  );
};

export default Order;