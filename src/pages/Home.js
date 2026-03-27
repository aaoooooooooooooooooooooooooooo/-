// src/pages/Home.js
import React, { useState, useEffect } from 'react';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import Carousel from '../components/Carousel/Carousel';
import CategoryNav from '../components/CategoryNav/CategoryNav';
import Filter from '../components/Filter/Filter';
import './Home.css';

const Home = () => {
  // 状态管理
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: { min: '', max: '' },
    brands: [],
    rating: '',
    sales: ''
  });

  // 分类选项配置
  const categories = [
    { id: 'all', name: '全部商品' },
    { id: 'women', name: '女装' },
    { id: 'men', name: '男装' },
    { id: 'shoes', name: '鞋靴' },
    { id: 'accessories', name: '配饰' },
    { id: 'beauty', name: '美妆' }
  ];

  // 排序选项配置
  const sortOptions = [
    { id: 'default', name: '默认排序' },
    { id: 'price-asc', name: '价格从低到高' },
    { id: 'price-desc', name: '价格从高到低' },
    { id: 'popular', name: '最受欢迎' },
    { id: 'newest', name: '最新上架' }
  ];

  // 组件挂载时从localStorage加载搜索历史
  useEffect(() => {
    const savedHistory = localStorage.getItem('searchHistory');
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to parse search history:', error);
      }
    }
  }, []);

  // 搜索历史变化时保存到localStorage
  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  /**
   * 处理搜索功能
   * 1. 验证搜索词
   * 2. 保存到搜索历史
   * 3. 触发搜索逻辑
   */
  const handleSearch = () => {
    const query = searchQuery.trim();
    
    if (query) {
      console.log('执行搜索:', query);
      
      // 保存到搜索历史（去重，最多保存5条）
      if (!searchHistory.includes(query)) {
        setSearchHistory(prev => [query, ...prev.slice(0, 4)]);
      }
      
      // 隐藏搜索建议
      setShowSuggestions(false);
      
      // 这里可以触发搜索API调用
      // 或者只是更新状态，让ProductGrid组件响应
    } else {
      console.log('请输入搜索关键词');
    }
  };

  /**
   * 从搜索历史中选择搜索词
   * @param {string} query - 选择的搜索词
   */
  const selectFromHistory = (query) => {
    setSearchQuery(query);
    setShowSuggestions(false);
    // 使用setTimeout确保状态更新后再执行搜索
    setTimeout(() => {
      handleSearch();
    }, 0);
  };

  /**
   * 清空搜索历史
   */
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  /**
   * 清空当前搜索词
   */
  const clearSearch = () => {
    setSearchQuery('');
    setShowSuggestions(false);
  };

  /**
   * 处理分类切换
   * @param {string} categoryId - 分类ID
   */
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    // 切换分类时清空搜索
    if (searchQuery) {
      clearSearch();
    }
  };

  /**
   * 处理筛选条件变化
   * @param {object} newFilters - 新的筛选条件
   */
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="home-page">
      {/* === 轮播图区域 === */}
      <div className="carousel-section">
        <Carousel />
      </div>

      {/* === 主要内容区域 === */}
      <div className="main-content">
        {/* 左侧侧边栏 */}
        <div className="sidebar">
          <CategoryNav />
        </div>

        {/* 中间筛选区域 */}
        <div className="filter-area">
          <Filter 
            filters={filters}
            onFilterChange={handleFilterChange}
          />
        </div>

        {/* 右侧商品区域 */}
        <div className="main-area">
          {/* === 搜索区域 === */}
          <div className="search-section">
            <div className="search-container">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearch();
                }}
                className="search-form"
              >
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="搜索商品..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => searchHistory.length > 0 && setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSearch();
                      }
                    }}
                  />
                  
                  {/* 清空按钮 - 有搜索内容时显示 */}
                  {searchQuery && (
                    <button 
                      type="button"
                      className="clear-btn"
                      onClick={clearSearch}
                      title="清空搜索"
                    >
                      ×
                    </button>
                  )}
                  
                  {/* 搜索按钮 */}
                  <button 
                    type="submit" 
                    className="search-btn"
                    title="搜索"
                  >
                    🔍
                  </button>
                </div>
              </form>

              {/* 搜索建议下拉框 */}
              {showSuggestions && searchHistory.length > 0 && (
                <div className="search-suggestions">
                  <div className="suggestions-header">
                    <span>搜索历史</span>
                    <button 
                      onClick={clearHistory} 
                      className="clear-history"
                      title="清空历史记录"
                    >
                      清空
                    </button>
                  </div>
                  {searchHistory.map((item, index) => (
                    <div
                      key={index}
                      className="suggestion-item"
                      onClick={() => selectFromHistory(item)}
                      title={`搜索: ${item}`}
                    >
                      🔍 {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* === 搜索状态显示 === */}
          {searchQuery && (
            <div className="search-status">
              <div className="status-content">
                <span>搜索关键词: <strong>{searchQuery}</strong></span>
                <button 
                  onClick={clearSearch} 
                  className="cancel-search"
                  title="取消搜索"
                >
                  取消搜索
                </button>
              </div>
            </div>
          )}

          {/* === 商品展示区域 === */}
          <div className="products-section">
            {/* 分类标题 - 只有当选择具体分类且没有搜索时才显示 */}
            {selectedCategory !== 'all' && !searchQuery && (
              <h2 className="section-title">
                {categories.find(c => c.id === selectedCategory)?.name}
              </h2>
            )}
            
            {/* 搜索标题 - 当有搜索词时显示 */}
            {searchQuery && (
              <h2 className="section-title">
                搜索 "{searchQuery}" 的结果
              </h2>
            )}
            
            {/* 商品网格组件 - 传递所有参数 */}
            <ProductGrid 
              category={selectedCategory !== 'all' ? selectedCategory : ''}
              searchQuery={searchQuery}
              sortBy={sortBy}
              filters={filters}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;