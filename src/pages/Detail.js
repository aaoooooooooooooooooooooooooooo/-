// src/pages/Detail/index.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import LazyImage from '../components/LazyImage/LazyImage';
import Loading from '../components/Loading/Loading';
import './Detail.css';


const Detail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('红色');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedImage, setSelectedImage] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // 模拟商品数据获取
  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const productData = {
        id: 1,
        name: '时尚女装连衣裙',
        price: 299,
        originalPrice: 599,
        images: [
          'https://picsum.photos/400/500?random=1',
          'https://picsum.photos/400/500?random=2',
          'https://picsum.photos/400/500?random=3'
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['红色', '黑色', '白色', '蓝色'],
        description: '这款连衣裙采用优质面料，设计时尚，适合多种场合穿着。',
        details: `
          面料: 100%棉
          尺码: XS-XXL
          颜色: 多种颜色可选
          洗涤说明: 建议手洗，不可漂白
        `,
        rating: 4.5,
        reviews: 128,
        stock: 50
      };
      
      setProduct(productData);
      
      // 生成相关推荐商品
      const relatedData = Array.from({ length: 6 }, (_, i) => ({
        id: i + 100,
        name: `相关商品${i + 1}`,
        price: Math.floor(Math.random() * 500) + 100,
        originalPrice: Math.floor(Math.random() * 600) + 150,
        image: `https://picsum.photos/200/200?random=${i + 10}`,
        rating: (Math.random() * 2 + 3).toFixed(1),
        reviewCount: Math.floor(Math.random() * 500)
      }));
      setRelatedProducts(relatedData);
      setIsLoading(false);
    };

    fetchProduct();
  }, [id]);

  // 显示加载状态
  if (isLoading) {
    return (
      <div className="detail-page">
        <Loading size="large" text="加载商品详情..." />
      </div>
    );
  }

  // 显示错误状态
  if (!product) {
    return (
      <div className="detail-page">
        <div className="error-container">
          <h2>商品不存在</h2>
          <p>抱歉，您请求的商品不存在或已下架。</p>
          <Link to="/" className="continue-shopping">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  // 物流信息
  const shippingInfo = {
    deliveryTime: '3-5个工作日',
    shippingCost: '¥10 (满¥200包邮)',
    returnPolicy: '7天无理由退换货',
    warranty: '1年质量保证'
  };

  return (
    <div className="detail-page">
      {/* 顶部装饰 */}
      <div className="detail-header">
        <h1>商品详情</h1>
        <div className="breadcrumb">
          <Link to="/">首页</Link> &gt; 
          <span>商品详情</span>
        </div>
      </div>

      {/* 商品主信息区 */}
      <div className="product-main">
        {/* 商品图片 */}
        <div className="product-images">
          <div className="main-image">
            <LazyImage src={product.images[selectedImage]} alt={product.name} />
          </div>
          <div className="thumbnails">
            {product.images.map((img, index) => (
              <LazyImage 
                key={index} 
                src={img} 
                alt={`商品图${index + 1}`}
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        {/* 商品信息 */}
        <div className="product-info">
          <h2>{product.name}</h2>
          
          <div className="price-section">
            <span className="current-price">¥{product.price}</span>
            {product.originalPrice && (
              <span className="original-price">¥{product.originalPrice}</span>
            )}
            {product.originalPrice && (
              <span className="discount">
                省¥{product.originalPrice - product.price}
              </span>
            )}
          </div>

          <div className="rating-section">
            <span className="stars">{"★".repeat(Math.floor(product.rating))}☆</span>
            <span className="rating-text">({product.rating}分 • {product.reviews}条评价)</span>
          </div>

          <div className="selection-section">
            <div className="color-selector">
              <label>颜色:</label>
              <div className="color-options">
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`color-btn ${selectedColor === color ? 'selected' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="size-selector">
              <label>尺码:</label>
              <div className="size-options">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-selector">
              <label>数量:</label>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input 
                  type="number" 
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max={product.stock}
                />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <span className="stock-info">库存: {product.stock}件</span>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="add-to-cart"
              onClick={() => {
                addToCart({
                  ...product,
                  selectedColor,
                  selectedSize
                }, quantity);
                alert(`商品已加入购物车\n颜色: ${selectedColor}\n尺码: ${selectedSize}`);
              }}
            >
              加入购物车
            </button>
            <button 
              className="buy-now"
              onClick={() => {
                addToCart({
                  ...product,
                  selectedColor,
                  selectedSize
                }, quantity);
                navigate('/cart');
              }}
            >
              立即购买
            </button>
            <button 
              className={`favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
              onClick={() => {
                toggleFavorite(product);
                alert(isFavorite(product.id) ? '已取消收藏' : '商品已收藏');
              }}
              title={isFavorite(product.id) ? '取消收藏' : '收藏商品'}
            >
              {isFavorite(product.id) ? '❤️' : '🤍'}
              <span>收藏</span>
            </button>
          </div>

          {/* 物流信息 */}
          <div className="shipping-info">
            <h3>物流信息</h3>
            <ul>
              <li>预计送达: {shippingInfo.deliveryTime}</li>
              <li>运费: {shippingInfo.shippingCost}</li>
              <li>退换货: {shippingInfo.returnPolicy}</li>
              <li>质保: {shippingInfo.warranty}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 商品详情Tabs */}
      <div className="product-tabs">
        <div className="tab-headers">
          <button 
            className={activeTab === 'description' ? 'active' : ''}
            onClick={() => setActiveTab('description')}
          >
            商品描述
          </button>
          <button 
            className={activeTab === 'details' ? 'active' : ''}
            onClick={() => setActiveTab('details')}
          >
            商品详情
          </button>
          <button 
            className={activeTab === 'reviews' ? 'active' : ''}
            onClick={() => setActiveTab('reviews')}
          >
            用户评价
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'description' && (
            <div className="description-content">
              <p>{product.description}</p>
              <LazyImage src={product.images[1]} alt="商品描述" />
            </div>
          )}
          
          {activeTab === 'details' && (
            <div className="details-content">
              <pre>{product.details}</pre>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div className="reviews-content">
              <div className="reviews-summary">
                <h3>商品评价 ({product.reviews})</h3>
                <div className="average-rating">
                  <span className="average-score">{product.rating}</span>
                  <div className="stars">{"★".repeat(Math.floor(product.rating))}☆</div>
                </div>
              </div>
              
              {/* 评分分布 */}
              <div className="rating-distribution">
                {[5, 4, 3, 2, 1].map(star => (
                  <div key={star} className="rating-item">
                    <span className="rating-label">{star}星</span>
                    <div className="rating-bar-container">
                      <div 
                        className="rating-bar" 
                        style={{ width: `${Math.floor(Math.random() * 50) + 30}%` }}
                      ></div>
                    </div>
                    <span className="rating-count">{Math.floor(Math.random() * 30) + 5}</span>
                  </div>
                ))}
              </div>
              
              {/* 评价列表 */}
              <div className="reviews-list">
                {[1, 2, 3, 4, 5].map(review => (
                  <div key={review} className="review-item">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <span className="reviewer-name">用户{review * 1000}</span>
                        <div className="review-stars">{"★".repeat(Math.floor(Math.random() * 2) + 4)}☆</div>
                      </div>
                      <span className="review-date">{new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                    </div>
                    <div className="review-content">
                      <p>这款{product.name}非常不错，质量很好，物流也很快，推荐购买！</p>
                    </div>
                    <div className="review-specs">
                      <span>颜色: {product.colors[Math.floor(Math.random() * product.colors.length)]}</span>
                      <span>尺码: {product.sizes[Math.floor(Math.random() * product.sizes.length)]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 相关推荐商品 */}
      <div className="related-products">
        <h2 className="section-title">相关推荐</h2>
        <div className="related-products-grid">
          {relatedProducts.map(item => (
            <Link key={item.id} to={`/detail/${item.id}`} className="related-product-item">
              <div className="related-product-image">
                <LazyImage src={item.image} alt={item.name} />
              </div>
              <div className="related-product-info">
                <h3 className="related-product-name">{item.name}</h3>
                <div className="related-product-price">
                  <span className="current-price">¥{item.price}</span>
                  {item.originalPrice && (
                    <span className="original-price">¥{item.originalPrice}</span>
                  )}
                </div>
                <div className="related-product-rating">
                  <span className="stars">{"★".repeat(Math.floor(parseFloat(item.rating)))}☆</span>
                  <span className="review-count">({item.reviewCount}条评价)</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Detail;