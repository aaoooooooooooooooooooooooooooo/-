// src/components/ProductGrid/ProductGrid.js
import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from './ProductCard';
import useInfiniteScroll from '../InfiniteScroll/useInfiniteScroll';
import './ProductGrid.css';


const ProductGrid = ({ 
  category = '', 
  searchQuery = '',
  sortBy = 'default',
  filters = {},
  initialPageSize = 12,
  pageSize = 8 
}) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 模拟API调用
  const fetchProducts = useCallback(async (pageNum) => {
    try {
      // 这里应该替换为真实的API调用
      const response = await mockApiFetch(pageNum, pageSize, category, searchQuery, sortBy, filters);
      setError(null);
      return response;
    } catch (error) {
      console.error('获取商品失败:', error);
      setError('获取商品失败，请稍后重试');
      return { products: [], hasMore: false };
    }
  }, [category, pageSize, searchQuery, sortBy, filters]);

  // 初始加载
  useEffect(() => {
    const loadInitialProducts = async () => {
      setIsLoading(true);
      const { products: initialProducts, hasMore: initialHasMore } = 
        await fetchProducts(1);
      
      setProducts(initialProducts);
      setHasMore(initialHasMore);
      setPage(2);
      setIsLoading(false);
    };

    loadInitialProducts();
  }, [fetchProducts]);

  // 加载更多函数
  const loadMoreProducts = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    const { products: newProducts, hasMore: moreAvailable } = 
      await fetchProducts(page);
    
    if (newProducts.length > 0) {
      setProducts(prev => [...prev, ...newProducts]);
      setPage(prev => prev + 1);
    }
    
    setHasMore(moreAvailable);
    setIsLoading(false);
  }, [page, isLoading, hasMore, fetchProducts]);

  // 使用无限滚动Hook
  const { lastElementRef } = useInfiniteScroll(loadMoreProducts, hasMore);

  // 缓存对象
  const cache = React.useRef({});

  // 生成缓存键
  const generateCacheKey = (pageNum, size, cat, query, sort, filter) => {
    const { priceRange, brands, rating, sales } = filter;
    return `${cat}_${query}_${sort}_${JSON.stringify(priceRange)}_${brands.join(',')}_${rating}_${sales}_${pageNum}_${size}`;
  };

  // 模拟API函数
  const mockApiFetch = (pageNum, size, cat, query, sort, filter) => {
    const cacheKey = generateCacheKey(pageNum, size, cat, query, sort, filter);
    
    // 检查缓存
    if (cache.current[cacheKey]) {
      console.log('从缓存获取数据:', cacheKey);
      return Promise.resolve(cache.current[cacheKey]);
    }

    return new Promise(resolve => {
      setTimeout(() => {
        let allProducts = generateMockProducts(cat);
        
        // 使用searchQuery过滤商品
        if (query) {
          allProducts = allProducts.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase())
          );
        }
        
        // 应用筛选条件
        if (filter) {
          // 价格区间筛选
          if (filter.priceRange) {
            const { min, max } = filter.priceRange;
            if (min) {
              allProducts = allProducts.filter(product => product.price >= parseInt(min));
            }
            if (max) {
              allProducts = allProducts.filter(product => product.price <= parseInt(max));
            }
          }
          
          // 品牌筛选
          if (filter.brands && filter.brands.length > 0) {
            allProducts = allProducts.filter(product => 
              filter.brands.includes(product.brand)
            );
          }
          
          // 评分筛选
          if (filter.rating) {
            allProducts = allProducts.filter(product => 
              parseFloat(product.rating) >= parseFloat(filter.rating)
            );
          }
          
          // 销量筛选
          if (filter.sales) {
            const salesThreshold = parseInt(filter.sales);
            allProducts = allProducts.filter(product => 
              product.reviewCount >= salesThreshold
            );
          }
        }
        
        // 根据sortBy参数排序商品
        switch (sort) {
          case 'price-asc':
            allProducts.sort((a, b) => a.price - b.price);
            break;
          case 'price-desc':
            allProducts.sort((a, b) => b.price - a.price);
            break;
          case 'popular':
            allProducts.sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            allProducts.sort((a, b) => b.id - a.id);
            break;
          default:
            // 默认排序
            break;
        }
        
        const startIndex = (pageNum - 1) * size;
        const endIndex = startIndex + size;
        const fetchedProducts = allProducts.slice(startIndex, endIndex);
        
        const result = {
          products: fetchedProducts,
          hasMore: endIndex < allProducts.length
        };
        
        // 缓存结果
        cache.current[cacheKey] = result;
        console.log('缓存数据:', cacheKey);
        
        resolve(result);
      }, 800); // 模拟网络延迟
    });
  };

  const generateMockProducts = (cat) => {
    const categories = ['women', 'men', 'shoes'];
    const brands = ['nike', 'adidas', 'puma', 'underarmour', 'newbalance', 'converse'];
    const currentCategory = cat || 'all';
    
    return Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `${currentCategory === 'all' ? '商品' : currentCategory} ${i + 1}`,
      price: Math.floor(Math.random() * 1000) + 100,
      originalPrice: Math.floor(Math.random() * 1200) + 150,
      image: `https://picsum.photos/300/300?random=${i}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      brand: brands[Math.floor(Math.random() * brands.length)],
      rating: (Math.random() * 2 + 3).toFixed(1),
      reviewCount: Math.floor(Math.random() * 1000),
      discount: Math.random() > 0.5 ? Math.floor(Math.random() * 50) + 10 : 0
    }));
  };

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>重新加载</button>
      </div>
    );
  }

  if (isLoading && products.length === 0) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>加载商品中...</p>
      </div>
    );
  }

  return (
    <div className="product-grid-container">
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            ref={index === products.length - 1 ? lastElementRef : null}
          />
        ))}
      </div>
      
      {isLoading && products.length > 0 && (
        <div className="loading-more">
          <div className="spinner small"></div>
          <p>加载更多商品...</p>
        </div>
      )}
      
      {!hasMore && products.length > 0 && (
        <div className="no-more">
          <p>没有更多商品了</p>
        </div>
      )}
      
      {products.length === 0 && !isLoading && (
        <div className="empty-state">
          <p>暂时没有商品</p>
        </div>
      )}
    </div>
  );
};


export default ProductGrid;