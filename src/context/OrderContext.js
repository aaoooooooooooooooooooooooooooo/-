// src/context/OrderContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';

// 创建订单上下文
const OrderContext = createContext();

// 订单动作类型
const ACTIONS = {
  SET_ORDERS: 'SET_ORDERS',
  ADD_ORDER: 'ADD_ORDER',
  UPDATE_ORDER_STATUS: 'UPDATE_ORDER_STATUS',
  DELETE_ORDER: 'DELETE_ORDER'
};

// 订单状态初始值
const initialOrders = [];

// 订单reducer
const orderReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_ORDERS:
      return action.payload;
      
    case ACTIONS.ADD_ORDER:
      return [action.payload, ...state];
      
    case ACTIONS.UPDATE_ORDER_STATUS: {
      const { orderId, status } = action.payload;
      return state.map(order => 
        order.orderId === orderId 
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order
      );
    }
      
    case ACTIONS.DELETE_ORDER:
      return state.filter(order => order.orderId !== action.payload);
      
    default:
      return state;
  }
};

// 订单提供者组件
export const OrderProvider = ({ children }) => {
  const [orders, dispatch] = useReducer(orderReducer, initialOrders, () => {
    // 从本地存储加载订单数据
    const savedOrders = localStorage.getItem('orders');
    return savedOrders ? JSON.parse(savedOrders) : initialOrders;
  });
  
  // 当订单数据变化时保存到本地存储
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);
  
  // 添加订单
  const addOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      orderId: 'ORD' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'pending'
    };
    dispatch({ type: ACTIONS.ADD_ORDER, payload: newOrder });
    return newOrder;
  };
  
  // 更新订单状态
  const updateOrderStatus = (orderId, status) => {
    dispatch({ 
      type: ACTIONS.UPDATE_ORDER_STATUS, 
      payload: { orderId, status }
    });
  };
  
  // 删除订单
  const deleteOrder = (orderId) => {
    dispatch({ type: ACTIONS.DELETE_ORDER, payload: orderId });
  };
  
  // 获取单个订单
  const getOrderById = (orderId) => {
    return orders.find(order => order.orderId === orderId);
  };
  
  // 获取订单统计
  const getOrderStats = () => {
    return {
      total: orders.length,
      pending: orders.filter(order => order.status === 'pending').length,
      paid: orders.filter(order => order.status === 'paid').length,
      shipping: orders.filter(order => order.status === 'shipping').length,
      delivered: orders.filter(order => order.status === 'delivered').length,
      cancelled: orders.filter(order => order.status === 'cancelled').length
    };
  };
  
  // 提供的上下文值
  const value = {
    orders,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    getOrderById,
    getOrderStats
  };
  
  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};

// 自定义hook，用于在组件中访问订单上下文
export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};