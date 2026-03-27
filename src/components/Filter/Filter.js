// src/components/Filter/Filter.js
import React, { useState } from 'react';
import './Filter.css';

const Filter = ({ filters, onFilterChange }) => {
  const [priceRange, setPriceRange] = useState({
    min: filters.priceRange?.min || '',
    max: filters.priceRange?.max || ''
  });
  const [selectedBrands, setSelectedBrands] = useState(filters.brands || []);
  const [selectedRating, setSelectedRating] = useState(filters.rating || '');
  const [selectedSales, setSelectedSales] = useState(filters.sales || '');

  // 品牌列表
  const brands = [
    { id: 'nike', name: 'Nike' },
    { id: 'adidas', name: 'Adidas' },
    { id: 'puma', name: 'Puma' },
    { id: 'underarmour', name: 'Under Armour' },
    { id: 'newbalance', name: 'New Balance' },
    { id: 'converse', name: 'Converse' }
  ];

  // 销量选项
  const salesOptions = [
    { id: '', name: '全部销量' },
    { id: '100+', name: '100件以上' },
    { id: '500+', name: '500件以上' },
    { id: '1000+', name: '1000件以上' }
  ];

  // 评分选项
  const ratingOptions = [
    { id: '', name: '全部评分' },
    { id: '4', name: '4分及以上' },
    { id: '4.5', name: '4.5分及以上' },
    { id: '5', name: '5分' }
  ];

  // 处理价格区间变化
  const handlePriceChange = (field, value) => {
    const newPriceRange = { ...priceRange, [field]: value };
    setPriceRange(newPriceRange);
    onFilterChange({
      ...filters,
      priceRange: newPriceRange
    });
  };

  // 处理品牌选择
  const handleBrandToggle = (brandId) => {
    let newSelectedBrands;
    if (selectedBrands.includes(brandId)) {
      newSelectedBrands = selectedBrands.filter(id => id !== brandId);
    } else {
      newSelectedBrands = [...selectedBrands, brandId];
    }
    setSelectedBrands(newSelectedBrands);
    onFilterChange({
      ...filters,
      brands: newSelectedBrands
    });
  };

  // 处理评分选择
  const handleRatingChange = (rating) => {
    setSelectedRating(rating);
    onFilterChange({
      ...filters,
      rating
    });
  };

  // 处理销量选择
  const handleSalesChange = (sales) => {
    setSelectedSales(sales);
    onFilterChange({
      ...filters,
      sales
    });
  };

  // 重置所有筛选条件
  const handleReset = () => {
    setPriceRange({ min: '', max: '' });
    setSelectedBrands([]);
    setSelectedRating('');
    setSelectedSales('');
    onFilterChange({
      priceRange: { min: '', max: '' },
      brands: [],
      rating: '',
      sales: ''
    });
  };

  return (
    <div className="filter-container">
      <div className="filter-section">
        <h3 className="filter-title">筛选</h3>
        
        {/* 价格区间 */}
        <div className="filter-group">
          <h4 className="filter-group-title">价格区间</h4>
          <div className="price-range">
            <input
              type="number"
              placeholder="最低价"
              value={priceRange.min}
              onChange={(e) => handlePriceChange('min', e.target.value)}
              className="price-input"
              min="0"
            />
            <span className="price-separator">-</span>
            <input
              type="number"
              placeholder="最高价"
              value={priceRange.max}
              onChange={(e) => handlePriceChange('max', e.target.value)}
              className="price-input"
              min="0"
            />
          </div>
        </div>

        {/* 品牌筛选 */}
        <div className="filter-group">
          <h4 className="filter-group-title">品牌</h4>
          <div className="brand-list">
            {brands.map(brand => (
              <label key={brand.id} className="brand-item">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand.id)}
                  onChange={() => handleBrandToggle(brand.id)}
                />
                <span className="brand-name">{brand.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 评分筛选 */}
        <div className="filter-group">
          <h4 className="filter-group-title">评分</h4>
          <div className="rating-options">
            {ratingOptions.map(option => (
              <button
                key={option.id}
                className={`rating-btn ${selectedRating === option.id ? 'active' : ''}`}
                onClick={() => handleRatingChange(option.id)}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>

        {/* 销量筛选 */}
        <div className="filter-group">
          <h4 className="filter-group-title">销量</h4>
          <div className="sales-options">
            {salesOptions.map(option => (
              <button
                key={option.id}
                className={`sales-btn ${selectedSales === option.id ? 'active' : ''}`}
                onClick={() => handleSalesChange(option.id)}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>

        {/* 重置按钮 */}
        <button className="reset-btn" onClick={handleReset}>
          重置筛选
        </button>
      </div>
    </div>
  );
};

export default Filter;