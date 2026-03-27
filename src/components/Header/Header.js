// src/components/Header/Header.js
import React, { useState, useEffect } from 'react';
import './Header.css';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated } = useUser();
  const navigate = useNavigate();
  
  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10; // 滚动超过10px时触发
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    
    // 添加滚动监听
    window.addEventListener('scroll', handleScroll);
    
    // 清理函数
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]); // 依赖项包含scrolled，确保状态变化时能正确更新
  
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <Link to="/">SHOP</Link>
        </div>
        
        {/* 搜索框 */}
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="搜索商品..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">搜索</button>
        </form>
        
        {/* 移动端菜单按钮 */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="菜单"
        >
          {mobileMenuOpen ? '×' : '☰'}
        </button>
        
        {/* 桌面端导航 */}
        <nav className="main-nav">
          <ul>
            <li><Link to="/">首页</Link></li>
            <li><Link to="/category/women">女装</Link></li>
            <li><Link to="/category/men">男装</Link></li>
            <li><Link to="/cart">购物车</Link></li>
            {isAuthenticated ? (
              <li><Link to="/user">我的</Link></li>
            ) : (
              <>
                <li><Link to="/login">登录</Link></li>
                <li><Link to="/register">注册</Link></li>
              </>
            )}
          </ul>
        </nav>
        
        {/* 移动端导航 */}
        {mobileMenuOpen && (
          <nav className="mobile-nav">
            <ul>
              <li><Link to="/" onClick={() => setMobileMenuOpen(false)}>首页</Link></li>
              <li><Link to="/category/women" onClick={() => setMobileMenuOpen(false)}>女装</Link></li>
              <li><Link to="/category/men" onClick={() => setMobileMenuOpen(false)}>男装</Link></li>
              <li><Link to="/cart" onClick={() => setMobileMenuOpen(false)}>购物车</Link></li>
              {isAuthenticated ? (
                <li><Link to="/user" onClick={() => setMobileMenuOpen(false)}>我的</Link></li>
              ) : (
                <>
                  <li><Link to="/login" onClick={() => setMobileMenuOpen(false)}>登录</Link></li>
                  <li><Link to="/register" onClick={() => setMobileMenuOpen(false)}>注册</Link></li>
                </>
              )}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;