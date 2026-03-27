// src/App.js
import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { UserProvider } from './context/UserContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AddressProvider } from './context/AddressContext';
import { CouponsProvider } from './context/CouponsContext';
import Layout from './components/Layout/Layout';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Transition from './components/Transition/Transition';

// 懒加载页面组件
const Home = lazy(() => import('./pages/Home'));
const Cart = lazy(() => import('./pages/Cart'));
const Detail = lazy(() => import('./pages/Detail'));
const Category = lazy(() => import('./pages/Category'));
const Order = lazy(() => import('./pages/Order'));
const Payment = lazy(() => import('./pages/Payment'));
const PaymentSuccess = lazy(() => import('./pages/PaymentSuccess'));
const Orders = lazy(() => import('./pages/Orders'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const User = lazy(() => import('./pages/User'));
const Search = lazy(() => import('./pages/Search'));

// 加载中组件
const Loading = () => (
  <div className="loading-container">
    <div className="spinner"></div>
    <p>加载中...</p>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <UserProvider>
        <FavoritesProvider>
          <AddressProvider>
            <CouponsProvider>
              <CartProvider>
                <OrderProvider>
                  <Router>
                    <Suspense fallback={<Loading />}>
                      <Routes>
                        <Route path="/" element={<Transition><Layout><Home /></Layout></Transition>} />
                        <Route path="/cart" element={<Transition><Layout><Cart /></Layout></Transition>} />
                        <Route path="/detail/:id" element={<Transition><Layout><Detail /></Layout></Transition>} />
                        <Route path="/category/:categoryId" element={<Transition><Layout><Category /></Layout></Transition>} />
                        <Route path="/order" element={<Transition><Layout><Order /></Layout></Transition>} />
                        <Route path="/payment" element={<Transition><Layout><Payment /></Layout></Transition>} />
                        <Route path="/payment/success" element={<Transition><Layout><PaymentSuccess /></Layout></Transition>} />
                        <Route path="/orders" element={<Transition><Layout><Orders /></Layout></Transition>} />
                        <Route path="/login" element={<Transition><Layout><Login /></Layout></Transition>} />
                        <Route path="/register" element={<Transition><Layout><Register /></Layout></Transition>} />
                        <Route path="/user" element={<Transition><Layout><User /></Layout></Transition>} />
                        <Route path="/search" element={<Transition><Layout><Search /></Layout></Transition>} />
                      </Routes>
                    </Suspense>
                  </Router>
                </OrderProvider>
              </CartProvider>
            </CouponsProvider>
          </AddressProvider>
        </FavoritesProvider>
      </UserProvider>
    </ErrorBoundary>
  );
}

export default App;
