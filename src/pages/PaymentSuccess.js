// src/pages/PaymentSuccess.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './PaymentSuccess.css';

const PaymentSuccess = () => {
  const location = useLocation();
  const { orderId, amount } = location.state || {};

  return (
    <div className="payment-success-page">
      <div className="success-container">
        <div className="success-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="40" fill="#28a745" />
            <path d="M30 40L36 46L50 32" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        
        <h1>支付成功！</h1>
        
        <div className="order-details">
          <div className="detail-row">
            <span>订单号：</span>
            <span className="order-id">{orderId}</span>
          </div>
          <div className="detail-row">
            <span>支付金额：</span>
            <span className="amount">¥{amount?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="detail-row">
            <span>支付时间：</span>
            <span>{new Date().toLocaleString('zh-CN')}</span>
          </div>
        </div>
        
        <div className="success-message">
          <p>感谢您的购买！</p>
          <p>我们将尽快为您安排发货。</p>
        </div>
        
        <div className="action-buttons">
          <Link to="/" className="continue-shopping">
            继续购物
          </Link>
          <Link to="/orders" className="view-orders">
            查看订单
          </Link>
        </div>
        
        <div className="order-status">
          <h3>订单状态</h3>
          <div className="status-timeline">
            <div className="status-item active">
              <div className="status-dot"></div>
              <div className="status-content">
                <h4>订单已创建</h4>
                <p>订单已成功创建</p>
              </div>
            </div>
            
            <div className="status-item active">
              <div className="status-dot"></div>
              <div className="status-content">
                <h4>支付成功</h4>
                <p>支付已完成</p>
              </div>
            </div>
            
            <div className="status-item">
              <div className="status-dot"></div>
              <div className="status-content">
                <h4>商家发货</h4>
                <p>等待商家发货</p>
              </div>
            </div>
            
            <div className="status-item">
              <div className="status-dot"></div>
              <div className="status-content">
                <h4>确认收货</h4>
                <p>等待收货</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="customer-service">
          <p>如有疑问，请联系客服</p>
          <p className="service-phone">客服热线：400-123-4567</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;