// src/pages/Category.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid/ProductGrid';

const Category = () => {
  const { categoryId } = useParams();
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  // 分类名称映射
  const categoryNames = {
    women: '女装',
    men: '男装',
    shoes: '鞋靴',
    accessories: '配饰',
    beauty: '美妆'
  };

  return (
    <div className="category-page">
      {/* 顶部装饰 */}
      <div className="category-header">
        <h1>{categoryNames[categoryId] || '商品分类'}</h1>
        <div className="breadcrumb">
          <Link to="/">首页</Link> &gt; 
          <span>{categoryNames[categoryId] || '分类'}</span>
        </div>
      </div>

      {/* 搜索和筛选工具栏 */}
      <div className="toolbar-section">
        {/* 搜索区域 */}
        <div className="search-container">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              // 搜索逻辑已在ProductGrid组件中处理
            }}
            className="search-form"
          >
            <div className="search-box">
              <input
                type="text"
                placeholder="搜索商品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit" 
                className="search-btn"
                title="搜索"
              >
                🔍
              </button>
            </div>
          </form>
        </div>

        {/* 排序下拉框 */}
        <div className="sort-dropdown">
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            title="选择排序方式"
          >
            <option value="default">默认排序</option>
            <option value="price-asc">价格从低到高</option>
            <option value="price-desc">价格从高到低</option>
            <option value="popular">最受欢迎</option>
            <option value="newest">最新上架</option>
          </select>
        </div>
      </div>

      {/* 商品展示区域 */}
      <div className="products-section">
        <h2 className="section-title">
          {categoryNames[categoryId] || '商品分类'}
        </h2>
        
        {/* 商品网格组件 */}
        <ProductGrid 
          category={categoryId}
          searchQuery={searchQuery}
          sortBy={sortBy}
        />
      </div>
    </div>
  );
};

export default Category;