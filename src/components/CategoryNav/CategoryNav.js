// src/components/CategoryNav/CategoryNav.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './CategoryNav.css';

const CategoryNav = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showSubcategories, setShowSubcategories] = useState(false);

  // 主分类数据
  const mainCategories = [
    {
      id: 'all',
      name: '全部商品',
      icon: '🏠',
      subcategories: []
    },
    {
      id: 'women',
      name: '女装',
      icon: '👗',
      subcategories: [
        { id: 'dresses', name: '连衣裙' },
        { id: 'tshirts', name: 'T恤' },
        { id: 'pants', name: '裤子' },
        { id: 'coats', name: '外套' },
        { id: 'skirts', name: '裙子' }
      ]
    },
    {
      id: 'men',
      name: '男装',
      icon: '👔',
      subcategories: [
        { id: 'shirts', name: '衬衫' },
        { id: 'trousers', name: '长裤' },
        { id: 'jackets', name: '夹克' },
        { id: 'hoodies', name: '卫衣' },
        { id: 'shorts', name: '短裤' }
      ]
    },
    {
      id: 'shoes',
      name: '鞋靴',
      icon: '👟',
      subcategories: [
        { id: 'sneakers', name: '运动鞋' },
        { id: 'boots', name: '靴子' },
        { id: 'sandals', name: '凉鞋' },
        { id: 'heels', name: '高跟鞋' },
        { id: 'casual', name: '休闲鞋' }
      ]
    },
    {
      id: 'accessories',
      name: '配饰',
      icon: '💍',
      subcategories: [
        { id: 'bags', name: '包包' },
        { id: 'jewelry', name: '珠宝' },
        { id: 'watches', name: '手表' },
        { id: 'scarves', name: '围巾' },
        { id: 'hats', name: '帽子' }
      ]
    },
    {
      id: 'beauty',
      name: '美妆',
      icon: '💄',
      subcategories: [
        { id: 'skincare', name: '护肤' },
        { id: 'makeup', name: '彩妆' },
        { id: 'perfume', name: '香水' },
        { id: 'tools', name: '工具' },
        { id: 'haircare', name: '护发' }
      ]
    },
    {
      id: 'electronics',
      name: '电子产品',
      icon: '📱',
      subcategories: [
        { id: 'phones', name: '手机' },
        { id: 'laptops', name: '电脑' },
        { id: 'accessories', name: '配件' },
        { id: 'audio', name: '音频' },
        { id: 'cameras', name: '相机' }
      ]
    },
    {
      id: 'home',
      name: '家居',
      icon: '🏡',
      subcategories: [
        { id: 'furniture', name: '家具' },
        { id: 'bedding', name: '床上用品' },
        { id: 'decor', name: '装饰品' },
        { id: 'kitchen', name: '厨房用品' },
        { id: 'bathroom', name: '卫浴' }
      ]
    }
  ];

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    const category = mainCategories.find(cat => cat.id === categoryId);
    setShowSubcategories(category && category.subcategories.length > 0);
  };

  const activeCategoryData = mainCategories.find(cat => cat.id === activeCategory);

  return (
    <div className="category-nav-container">
      {/* 主分类列表 */}
      <div className="main-categories">
        {mainCategories.map(category => (
          <Link
            key={category.id}
            to={`/category/${category.id}`}
            className={`main-category-item ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.id)}
          >
            <span className="category-icon">{category.icon}</span>
            <span className="category-name">{category.name}</span>
            {category.subcategories.length > 0 && (
              <span className="category-arrow">›</span>
            )}
          </Link>
        ))}
      </div>

      {/* 子分类面板 */}
      {showSubcategories && activeCategoryData && activeCategoryData.subcategories.length > 0 && (
        <div className="subcategories-panel">
          <div className="subcategories-header">
            <h3>{activeCategoryData.name}</h3>
          </div>
          <div className="subcategories-grid">
            {activeCategoryData.subcategories.map(subcategory => (
              <Link
                key={subcategory.id}
                to={`/category/${activeCategoryData.id}/${subcategory.id}`}
                className="subcategory-item"
              >
                <span className="subcategory-name">{subcategory.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryNav;