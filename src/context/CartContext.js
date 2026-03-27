// src/context/CartContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';

// 创建Context
const CartContext = createContext();

// 初始购物车数据
const initialCart = {
  items: [],
  total: 0,
  itemCount: 0
};

// Action Types
const ACTIONS = {
  ADD_TO_CART: 'ADD_TO_CART',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  CLEAR_CART: 'CLEAR_CART'
};

// 计算总金额
const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

// 计算总商品数
const calculateItemCount = (items) => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

// Reducer函数
const cartReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_TO_CART: {
      const { product, quantity = 1 } = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      let updatedItems;
      if (existingItem) {
        // 如果商品已存在，增加数量
        updatedItems = state.items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // 添加新商品
        updatedItems = [...state.items, { ...product, quantity }];
      }

      // 计算总价和总数
      const total = calculateTotal(updatedItems);
      const itemCount = calculateItemCount(updatedItems);

      return {
        items: updatedItems,
        total,
        itemCount
      };
    }

    case ACTIONS.UPDATE_QUANTITY: {
      const { productId, newQuantity } = action.payload;
      if (newQuantity < 1) return state;

      const updatedItems = state.items.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ).filter(item => item.quantity > 0); // 移除数量为0的商品

      const total = calculateTotal(updatedItems);
      const itemCount = calculateItemCount(updatedItems);

      return {
        items: updatedItems,
        total,
        itemCount
      };
    }

    case ACTIONS.REMOVE_FROM_CART: {
      const { productId } = action.payload;
      const updatedItems = state.items.filter(item => item.id !== productId);
      const total = calculateTotal(updatedItems);
      const itemCount = calculateItemCount(updatedItems);

      return {
        items: updatedItems,
        total,
        itemCount
      };
    }

    case ACTIONS.CLEAR_CART:
      return initialCart;

    default:
      return state;
  }
};

// Provider组件
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialCart, () => {
    // 从localStorage加载购物车
    const savedCart = localStorage.getItem('shoppingCart');
    return savedCart ? JSON.parse(savedCart) : initialCart;
  });

  // 保存购物车到localStorage
  useEffect(() => {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
  }, [cart]);

  // 添加商品到购物车
  const addToCart = (product, quantity = 1) => {
    dispatch({
      type: ACTIONS.ADD_TO_CART,
      payload: { product, quantity }
    });
  };

  // 更新商品数量
  const updateQuantity = (productId, newQuantity) => {
    dispatch({
      type: ACTIONS.UPDATE_QUANTITY,
      payload: { productId, newQuantity }
    });
  };

  // 从购物车移除商品
  const removeFromCart = (productId) => {
    dispatch({
      type: ACTIONS.REMOVE_FROM_CART,
      payload: { productId }
    });
  };

  // 清空购物车
  const clearCart = () => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

// 自定义Hook
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart必须在CartProvider内使用');
  }
  return context;
};