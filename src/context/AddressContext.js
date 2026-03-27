import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AddressContext = createContext();

const initialState = {
  addresses: [],
  isLoading: true
};

const addressReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ADDRESSES':
      return {
        ...state,
        addresses: action.payload,
        isLoading: false
      };
    case 'ADD_ADDRESS':
      return {
        ...state,
        addresses: [...state.addresses, { ...action.payload, id: Date.now() }]
      };
    case 'UPDATE_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.map(address =>
          address.id === action.payload.id ? action.payload : address
        )
      };
    case 'DELETE_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.filter(address => address.id !== action.payload)
      };
    case 'SET_DEFAULT_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.map(address => ({
          ...address,
          isDefault: address.id === action.payload
        }))
      };
    default:
      return state;
  }
};

export const AddressProvider = ({ children }) => {
  const [state, dispatch] = useReducer(addressReducer, initialState);

  useEffect(() => {
    const storedAddresses = localStorage.getItem('addresses');
    if (storedAddresses) {
      dispatch({ type: 'SET_ADDRESSES', payload: JSON.parse(storedAddresses) });
    } else {
      dispatch({ type: 'SET_ADDRESSES', payload: [] });
    }
  }, []);

  useEffect(() => {
    if (!state.isLoading) {
      localStorage.setItem('addresses', JSON.stringify(state.addresses));
    }
  }, [state.addresses, state.isLoading]);

  const addAddress = (address) => {
    dispatch({ type: 'ADD_ADDRESS', payload: address });
  };

  const updateAddress = (address) => {
    dispatch({ type: 'UPDATE_ADDRESS', payload: address });
  };

  const deleteAddress = (addressId) => {
    dispatch({ type: 'DELETE_ADDRESS', payload: addressId });
  };

  const setDefaultAddress = (addressId) => {
    dispatch({ type: 'SET_DEFAULT_ADDRESS', payload: addressId });
  };

  const getDefaultAddress = () => {
    return state.addresses.find(address => address.isDefault) || state.addresses[0];
  };

  const value = {
    ...state,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    getDefaultAddress
  };

  return <AddressContext.Provider value={value}>{children}</AddressContext.Provider>;
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};