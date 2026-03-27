import React, { createContext, useContext, useReducer, useEffect } from 'react';

const FavoritesContext = createContext();

const initialState = {
  favorites: [],
  isLoading: true
};

const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FAVORITES':
      return {
        ...state,
        favorites: action.payload,
        isLoading: false
      };
    case 'ADD_FAVORITE':
      if (state.favorites.some(item => item.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        favorites: [...state.favorites, action.payload]
      };
    case 'REMOVE_FAVORITE':
      return {
        ...state,
        favorites: state.favorites.filter(item => item.id !== action.payload)
      };
    case 'TOGGLE_FAVORITE':
      const exists = state.favorites.some(item => item.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          favorites: state.favorites.filter(item => item.id !== action.payload.id)
        };
      } else {
        return {
          ...state,
          favorites: [...state.favorites, action.payload]
        };
      }
    default:
      return state;
  }
};

export const FavoritesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(favoritesReducer, initialState);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      dispatch({ type: 'SET_FAVORITES', payload: JSON.parse(storedFavorites) });
    } else {
      dispatch({ type: 'SET_FAVORITES', payload: [] });
    }
  }, []);

  useEffect(() => {
    if (!state.isLoading) {
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    }
  }, [state.favorites, state.isLoading]);

  const addFavorite = (product) => {
    dispatch({ type: 'ADD_FAVORITE', payload: product });
  };

  const removeFavorite = (productId) => {
    dispatch({ type: 'REMOVE_FAVORITE', payload: productId });
  };

  const toggleFavorite = (product) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: product });
  };

  const isFavorite = (productId) => {
    return state.favorites.some(item => item.id === productId);
  };

  const value = {
    ...state,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};