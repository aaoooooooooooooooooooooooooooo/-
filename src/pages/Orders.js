// src/pages/Orders.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');
  
  // 订单状态映射
  const statusMap = {
    pending: { label: '待支付', color: '#ffc107' },
    paid: { label: '已支付', color: '#28a745' },
    shipping: { label: '配送中', color: '#17a2b8' },
    delivered: { label: '已送达', color: '#6c757d' },
    cancelled: { label: '已取消', color: '#dc3545' }
  };
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        
        // 从本地存储获取订单数据
        const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        
        // 模拟API延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        setOrders(storedOrders);
        
      } catch (error) {
        console.error('获取订单失败:', error);
        alert('获取订单失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, []);
  
  // 过滤订单
  const filteredOrders = selectedStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedStatus);
  
  // 格式化日期
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN');
  };
  
  // 计算订单商品总数
  const getTotalItems = (items) => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };
  
  // 获取状态样式
  const getStatusStyle = (status) => {
    return {
      backgroundColor: statusMap[status]?.color + '20',
      color: statusMap[status]?.color
    };
  };
  
  return (
    <div className="orders-page">
      <h1>我的订单</h1>
      
      {/* 订单状态筛选 */}
      <div className="status-filter">
        <button
          className={selectedStatus === 'all' ? 'active' : ''}
          onClick={() => setSelectedStatus('all')}
        >
          全部订单
        </button>
        <button
          className={selectedStatus === 'pending' ? 'active' : ''}
          onClick={() => setSelectedStatus('pending')}
        >
          待支付
        </button>
        <button
          className={selectedStatus === 'paid' ? 'active' : ''}
          onClick={() => setSelectedStatus('paid')}
        >
          已支付
        </button>
        <button
          className={selectedStatus === 'shipping' ? 'active' : ''}
          onClick={() => setSelectedStatus('shipping')}
        >
          配送中
        </button>
        <button
          className={selectedStatus === 'delivered' ? 'active' : ''}
          onClick={() => setSelectedStatus('delivered')}
        >
          已送达
        </button>
      </div>
      
      {/* 订单列表 */}
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>加载订单中...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="empty-orders">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="30" r="15" fill="#e9ecef" />
            <path d="M25 50L55 50" stroke="#6c757d" strokeWidth="4" strokeLinecap="round" />
            <path d="M35 40L45 40" stroke="#6c757d" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <h2>暂无订单</h2>
          <p>您还没有订单记录</p>
          <Link to="/" className="continue-shopping">
            去购物
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map(order => (
            <div key={order.orderId} className="order-card">
              {/* 订单头部 */}
              <div className="order-header">
                <div className="order-info">
                  <h3>订单号：<span className="order-id">{order.orderId}</span></h3>
                  <p>下单时间：{formatDate(order.createdAt)}</p>
                </div>
                <div className="order-status">
                  <span className="status-badge" style={getStatusStyle(order.status)}>
                    {statusMap[order.status]?.label}
                  </span>
                </div>
              </div>
              
              {/* 订单商品 */}
              <div className="order-items">
                {order.items.map(item => (
                  <div key={item.id} className="order-item">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <div className="item-price">¥{item.price}</div>
                    </div>
                    <div className="item-quantity">x{item.quantity}</div>
                  </div>
                ))}
              </div>
              
              {/* 订单底部 */}
              <div className="order-footer">
                <div className="order-summary">
                  <span>共 {getTotalItems(order.items)} 件商品</span>
                  <span className="total-amount">合计：¥{order.totalAmount.toFixed(2)}</span>
                </div>
                <div className="order-actions">
                  {order.status === 'pending' && (
                    <>
                      <button className="pay-btn">
                        立即支付
                      </button>
                      <button className="cancel-btn">
                        取消订单
                      </button>
                    </>
                  )}
                  {order.status === 'paid' && (
                    <button className="view-btn">
                      查看详情
                    </button>
                  )}
                  {order.status === 'shipping' && (
                    <button className="confirm-btn">
                      确认收货
                    </button>
                  )}
                  {order.status === 'delivered' && (
                    <>
                      <button className="review-btn">
                        评价
                      </button>
                      <button className="rebuy-btn">
                        再次购买
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;