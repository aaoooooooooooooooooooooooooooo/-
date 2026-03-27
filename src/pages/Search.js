import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import LazyImage from '../components/LazyImage/LazyImage';
import './Search.css';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    if (query) {
      searchProducts();
    }
  }, [query, sortBy]);

  const searchProducts = async () => {
    setIsLoading(true);
    
    try {
      // 模拟搜索API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 生成模拟搜索结果
      const results = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        name: `${query} 商品 ${i + 1}`,
        price: Math.floor(Math.random() * 500) + 100,
        originalPrice: Math.floor(Math.random() * 600) + 150,
        image: `https://picsum.photos/200/200?random=${i}`,
        rating: (Math.random() * 2 + 3).toFixed(1),
        reviewCount: Math.floor(Math.random() * 500),
        sales: Math.floor(Math.random() * 1000)
      }));
      
      // 根据排序方式排序
      let sortedResults = [...results];
      switch (sortBy) {
        case 'price-asc':
          sortedResults.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          sortedResults.sort((a, b) => b.price - a.price);
          break;
        case 'sales':
          sortedResults.sort((a, b) => b.sales - a.sales);
          break;
        case 'rating':
          sortedResults.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
          break;
        default:
          // 相关度排序（这里简单处理）
          break;
      }
      
      setSearchResults(sortedResults);
    } catch (error) {
      console.error('搜索失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sortOptions = [
    { value: 'relevance', label: '综合排序' },
    { value: 'price-asc', label: '价格从低到高' },
    { value: 'price-desc', label: '价格从高到低' },
    { value: 'sales', label: '销量优先' },
    { value: 'rating', label: '评分优先' }
  ];

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>搜索结果</h1>
        <div className="search-info">
          <span>搜索关键词: <strong>{query}</strong></span>
          <span>共找到 {searchResults.length} 个商品</span>
        </div>
      </div>

      <div className="search-controls">
        <div className="sort-selector">
          <label>排序方式:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>搜索中...</p>
        </div>
      ) : searchResults.length > 0 ? (
        <div className="search-results">
          {searchResults.map(product => (
            <Link key={product.id} to={`/detail/${product.id}`} className="product-item">
              <div className="product-image">
                <LazyImage src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">
                  <span className="current-price">¥{product.price}</span>
                  {product.originalPrice && (
                    <span className="original-price">¥{product.originalPrice}</span>
                  )}
                </div>
                <div className="product-rating">
                  <span className="stars">{"★".repeat(Math.floor(parseFloat(product.rating)))}☆</span>
                  <span className="review-count">({product.reviewCount}条评价)</span>
                </div>
                <div className="product-sales">月销 {product.sales} 件</div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>没有找到与"{query}"相关的商品</p>
          <Link to="/" className="go-home-btn">返回首页</Link>
        </div>
      )}
    </div>
  );
};

export default Search;