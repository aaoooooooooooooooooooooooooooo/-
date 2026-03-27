// src/pages/Payment.js
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Loading from '../components/Loading/Loading';
import './Payment.css';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, amount, paymentMethod } = location.state || {};
  
  const [paymentUrl, setPaymentUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, success, failed
  
  // 支付宝沙箱支付配置（模拟）
  const ALIPAY_CONFIG = {
    appId: '2021000000000000', // 沙箱应用ID
    gatewayUrl: 'https://openapi.alipaydev.com/gateway.do',
    returnUrl: `${window.location.origin}/payment/success`,
    notifyUrl: `${window.location.origin}/api/payments/alipay/callback`
  };
  
  // 微信支付配置（模拟）
  const WECHAT_CONFIG = {
    appId: 'wx0000000000000000', // 测试号appId
    mchId: '1000000000' // 测试商户号
  };
  
  useEffect(() => {
    if (!orderId || !amount) {
      navigate('/cart');
      return;
    }
    
    const initPayment = async () => {
      try {
        setLoading(true);
        
        // 模拟支付接口调用
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (paymentMethod === 'alipay') {
          // 生成支付宝支付链接（模拟）
          const params = new URLSearchParams({
            app_id: ALIPAY_CONFIG.appId,
            method: 'alipay.trade.page.pay',
            format: 'JSON',
            charset: 'UTF-8',
            sign_type: 'RSA2',
            timestamp: new Date().toISOString().replace(/[-:\.T]/g, '').substring(0, 14),
            version: '1.0',
            notify_url: ALIPAY_CONFIG.notifyUrl,
            return_url: ALIPAY_CONFIG.returnUrl,
            biz_content: JSON.stringify({
              out_trade_no: orderId,
              product_code: 'FAST_INSTANT_TRADE_PAY',
              total_amount: amount.toFixed(2),
              subject: `订单支付 - ${orderId}`,
              body: `订单${orderId}的支付`
            })
          });
          
          const payUrl = `${ALIPAY_CONFIG.gatewayUrl}?${params.toString()}`;
          setPaymentUrl(payUrl);
          
        } else if (paymentMethod === 'wechat') {
          // 微信支付需要生成二维码（模拟）
          setPaymentUrl('https://picsum.photos/300/300?random=123');
        }
        
        setLoading(false);
        
      } catch (error) {
        console.error('初始化支付失败:', error);
        setLoading(false);
      }
    };
    
    initPayment();
  }, [orderId, amount, paymentMethod, navigate]);
  
  // 模拟支付成功
  const handleSimulatePayment = () => {
    setLoading(true);
    
    // 更新订单状态
    setTimeout(() => {
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const updatedOrders = orders.map(order => 
        order.orderId === orderId 
          ? { ...order, status: 'paid', paidAt: new Date().toISOString() }
          : order
      );
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      
      setPaymentStatus('success');
      setLoading(false);
      
      // 跳转到支付成功页面
      setTimeout(() => {
        navigate('/payment/success', {
          state: { orderId, amount }
        });
      }, 1500);
    }, 1000);
  };
  
  // 取消支付
  const handleCancelPayment = () => {
    navigate('/cart');
  };
  
  if (loading) {
    return (
      <div className="payment-page">
        <Loading size="large" text="正在初始化支付..." />
      </div>
    );
  }
  
  return (
    <div className="payment-page">
      <h1>支付订单</h1>
      
      {/* 订单信息 */}
      <div className="order-info">
        <h2>订单信息</h2>
        <div className="info-row">
          <span>订单号：</span>
          <span className="order-id">{orderId}</span>
        </div>
        <div className="info-row">
          <span>支付金额：</span>
          <span className="amount">¥{amount.toFixed(2)}</span>
        </div>
        <div className="info-row">
          <span>支付方式：</span>
          <span>{paymentMethod === 'alipay' ? '支付宝支付' : '微信支付'}</span>
        </div>
      </div>
      
      {/* 支付方式展示 */}
      <div className="payment-display">
        <h2>请选择支付方式</h2>
        
        {paymentMethod === 'alipay' ? (
          <div className="alipay-payment">
            <div className="alipay-info">
              <h3>支付宝支付</h3>
              <p>请使用支付宝扫描下方二维码或点击按钮进行支付</p>
            </div>
            
            {/* 模拟支付宝二维码 */}
            <div className="payment-qrcode">
              <img 
                src="https://picsum.photos/300/300?random=alipay" 
                alt="支付宝支付二维码"
              />
              <p>支付宝沙箱支付二维码</p>
            </div>
            
            <div className="payment-notes">
              <p><strong>沙箱测试账号：</strong></p>
              <p>买家账号：test_00000000@sandbox.com</p>
              <p>登录密码：111111</p>
              <p>支付密码：111111</p>
            </div>
          </div>
        ) : (
          <div className="wechat-payment">
            <div className="wechat-info">
              <h3>微信支付</h3>
              <p>请使用微信扫描下方二维码进行支付</p>
            </div>
            
            {/* 模拟微信支付二维码 */}
            <div className="payment-qrcode">
              <img 
                src="https://picsum.photos/300/300?random=wechat" 
                alt="微信支付二维码"
              />
              <p>微信支付二维码</p>
            </div>
            
            <div className="payment-notes">
              <p><strong>测试说明：</strong></p>
              <p>由于微信支付需要企业认证，此处为演示版本</p>
            </div>
          </div>
        )}
      </div>
      
      {/* 操作按钮 */}
      <div className="payment-actions">
        <button 
          className="simulate-pay-btn"
          onClick={handleSimulatePayment}
          disabled={paymentStatus !== 'pending'}
        >
          {paymentStatus === 'pending' ? '模拟支付' : '支付中...'}
        </button>
        
        <button 
          className="cancel-btn"
          onClick={handleCancelPayment}
          disabled={paymentStatus !== 'pending'}
        >
          取消支付
        </button>
      </div>
      
      {/* 支付状态提示 */}
      {paymentStatus === 'success' && (
        <div className="payment-success-message">
          <h3>支付成功！</h3>
          <p>正在跳转到订单页面...</p>
        </div>
      )}
    </div>
  );
};

export default Payment;