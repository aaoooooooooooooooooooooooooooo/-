// src/components/Layout/Layout.js
import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const Layout = ({ children }) => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column' 
    }}>
      <Header />
      {/* 关键修改：为内容区域添加 padding-top，值等于 Header 的高度 */}
      <main style={{ 
        flex: 1, 
        padding: '20px',
        paddingTop: '80px' /* 假设 Header 高度为 60px + 20px 安全间距 */
      }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;