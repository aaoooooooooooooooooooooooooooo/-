import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CouponsContext = createContext();

const initialState = {
  coupons: [],
  isLoading: true
};

const couponsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_COUPONS':
      return {
        ...state,
        coupons: action.payload,
        isLoading: false
      };
    case 'ADD_COUPON':
      return {
        ...state,
        coupons: [...state.coupons, { ...action.payload, id: Date.now() }]
      };
    case 'USE_COUPON':
      return {
        ...state,
        coupons: state.coupons.map(coupon =>
          coupon.id === action.payload ? { ...coupon, used: true, usedAt: new Date() } : coupon
        )
      };
    case 'DELETE_COUPON':
      return {
        ...state,
        coupons: state.coupons.filter(coupon => coupon.id !== action.payload)
      };
    default:
      return state;
  }
};

export const CouponsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(couponsReducer, initialState);

  useEffect(() => {
    const storedCoupons = localStorage.getItem('coupons');
    if (storedCoupons) {
      dispatch({ type: 'SET_COUPONS', payload: JSON.parse(storedCoupons) });
    } else {
      dispatch({ type: 'SET_COUPONS', payload: [] });
    }
  }, []);

  useEffect(() => {
    if (!state.isLoading) {
      localStorage.setItem('coupons', JSON.stringify(state.coupons));
    }
  }, [state.coupons, state.isLoading]);

  const addCoupon = (coupon) => {
    dispatch({ type: 'ADD_COUPON', payload: coupon });
  };

  const useCoupon = (couponId) => {
    dispatch({ type: 'USE_COUPON', payload: couponId });
  };

  const deleteCoupon = (couponId) => {
    dispatch({ type: 'DELETE_COUPON', payload: couponId });
  };

  const getAvailableCoupons = (amount) => {
    return state.coupons.filter(coupon => !coupon.used && coupon.minAmount <= amount);
  };

  const getCouponById = (couponId) => {
    return state.coupons.find(coupon => coupon.id === couponId);
  };

  const value = {
    ...state,
    addCoupon,
    useCoupon,
    deleteCoupon,
    getAvailableCoupons,
    getCouponById
  };

  return <CouponsContext.Provider value={value}>{children}</CouponsContext.Provider>;
};

export const useCoupons = () => {
  const context = useContext(CouponsContext);
  if (!context) {
    throw new Error('useCoupons must be used within a CouponsProvider');
  }
  return context;
};