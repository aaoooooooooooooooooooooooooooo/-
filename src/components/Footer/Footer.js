// src/components/Footer/Footer.js
import React, { useState, useEffect } from 'react';
import './Footer.css';

// 社交媒体图标数据（SVG组件形式，避免外部依赖）
const socialIcons = [
  {
    name: 'facebook',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    ),
    url: 'https://facebook.com'
  },
  {
    name: 'twitter',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
      </svg>
    ),
    url: 'https://twitter.com'
  },
  {
    name: 'instagram',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
    url: 'https://instagram.com'
  }
];

// 产品分类数据
const productCategories = [
  { id: 1, name: '女装', link: '/category/women' },
  { id: 2, name: '男装', link: '/category/men' },
  { id: 3, name: '鞋靴', link: '/category/shoes' },
  { id: 4, name: '配饰', link: '/category/accessories' },
  { id: 5, name: '美妆', link: '/category/beauty' }
];

// 客户服务数据
const customerService = [
  { id: 1, name: '常见问题', link: '/faq' },
  { id: 2, name: '配送政策', link: '/shipping' },
  { id: 3, name: '退换货政策', link: '/returns' },
  { id: 4, name: '联系我们', link: '/contact' }
];

// 公司信息数据
const companyInfo = [
  { id: 1, name: '关于我们', link: '/about' },
  { id: 2, name: '加入我们', link: '/careers' },
  { id: 3, name: '媒体报道', link: '/press' },
  { id: 4, name: '隐私政策', link: '/privacy' },
  { id: 5, name: '服务条款', link: '/terms' }
];

// Footer组件
const Footer = () => {
  // 状态管理：主题模式、回到顶部按钮显示状态
  const [darkMode, setDarkMode] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // 监听滚动事件，控制回到顶部按钮显示
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 处理回到顶部功能
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // 处理主题切换
  const toggleTheme = () => {
    setDarkMode(!darkMode);
   // 在实际应用中，这里 可以保存到localStorage或上下文
    document.body.classList.toggle('dark-mode', !darkMode);
  };

  return (
    <footer className={`footer ${darkMode ? 'dark-mode' : ''}`}>
      {/* 回到顶部按钮 */}
      {showBackToTop && (
        <button 
          className="back-to-top" 
          onClick={scrollToTop}
          aria-label="回到顶部"
        >
          ↑
        </button>
      )}

      {/* 主要内容区域 */}
      <div className="footer-content">
        {/* 公司信息 & 社交媒体 */}
        <div className="footer-section company-info">
          <h3 className="footer-title">SHOP</h3>
          优质购物体验，全球精选好物
          
          {/* 社交媒体图标 */}
          <div className="social-icons">
            {socialIcons.map((social, index) => (
              <a 
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
          
          {/* 主题切换按钮 */}
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label={darkMode ? '切换到浅色模式' : '切换到深色模式'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* 产品分类 */}
        <div className="footer-section">
          <h3 className="footer-title">产品分类</h3>
          <ul className="footer-links">
            {productCategories.map(category => (
              <li key={category.id}>
                <a href={category.link}>{category.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* 客户服务 */}
        <div className="footer-section">
          <h3 className="footer-title">客户服务</h3>
          <ul className="footer-links">
            {customerService.map(service => (
              <li key={service.id}>
                <a href={service.link}>{service.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* 公司信息 */}
        <div className="footer-section">
          <h3 className="footer-title">公司信息</h3>
          <ul className="footer-links">
            {companyInfo.map(info => (
              <li key={info.id}>
                <a href={info.link}>{info.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 版权信息 */}
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} SHOP. 保留所有权利。
        <div className="legal-links">
          <a href="/privacy">隐私政策</a>
          <a href="/terms">服务条款</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;