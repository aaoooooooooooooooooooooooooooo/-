import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAddress } from '../context/AddressContext';
import { useCoupons } from '../context/CouponsContext';
import LazyImage from '../components/LazyImage/LazyImage';
import './User.css';

const User = () => {
  const { user, isAuthenticated, logout } = useUser();
  const { favorites, removeFavorite } = useFavorites();
  const { addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAddress();
  const { coupons, addCoupon, deleteCoupon } = useCoupons();
  const [activeTab, setActiveTab] = useState('profile');
  const [activeCouponTab, setActiveCouponTab] = useState('available');
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formData, setFormData] = useState({
    nickname: '',
    email: '',
    phone: ''
  });
  const [addressFormData, setAddressFormData] = useState({
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
    isDefault: false
  });
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [errors, setErrors] = useState({});
  const [addressErrors, setAddressErrors] = useState({});
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      setFormData({
        nickname: user.nickname || '',
        email: user.email || '',
        phone: user.phone || ''
      });
    }
  }, [user]);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleEdit = () => {
    setEditingProfile(true);
  };

  const handleCancel = () => {
    setEditingProfile(false);
    setErrors({});
  };

  const handleSave = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = '请输入邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    
    if (!formData.phone) {
      newErrors.phone = '请输入手机号';
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入有效的手机号';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // 这里应该调用更新用户信息的API
    console.log('更新用户信息:', formData);
    setEditingProfile(false);
    alert('个人信息已更新');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const menuItems = [
    { id: 'profile', label: '个人信息', icon: '👤' },
    { id: 'orders', label: '我的订单', icon: '📋' },
    { id: 'address', label: '收货地址', icon: '📍' },
    { id: 'favorites', label: '我的收藏', icon: '❤️' },
    { id: 'coupons', label: '优惠券', icon: '🎫' }
  ];

  return (
    <div className="user-page">
      <div className="user-container">
        {/* 用户信息卡片 */}
        <div className="user-profile-card">
          <div className="profile-header">
            <div className="avatar">
              <img src={user.avatar} alt={user.nickname} />
            </div>
            <div className="user-info">
              <h2>{user.nickname}</h2>
              <p>用户名: {user.username}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>退出登录</button>
        </div>

        {/* 菜单导航 */}
        <div className="user-menu">
          <ul>
            {menuItems.map(item => (
              <li 
                key={item.id}
                className={activeTab === item.id ? 'active' : ''}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 内容区域 */}
        <div className="user-content">
          {/* 个人信息 */}
          {activeTab === 'profile' && (
            <div className="profile-section">
              <h3>个人信息</h3>
              
              {editingProfile ? (
                <div className="profile-form">
                  <div className="form-group">
                    <label htmlFor="nickname">昵称</label>
                    <input
                      type="text"
                      id="nickname"
                      name="nickname"
                      value={formData.nickname}
                      onChange={handleChange}
                      placeholder="请输入昵称"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">邮箱</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="请输入邮箱"
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">手机号</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="请输入手机号"
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                  
                  <div className="form-actions">
                    <button className="cancel-btn" onClick={handleCancel}>取消</button>
                    <button className="save-btn" onClick={handleSave}>保存</button>
                  </div>
                </div>
              ) : (
                <div className="profile-info">
                  <div className="info-item">
                    <span className="label">昵称:</span>
                    <span className="value">{user.nickname}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">邮箱:</span>
                    <span className="value">{user.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">手机号:</span>
                    <span className="value">{user.phone}</span>
                  </div>
                  <button className="edit-btn" onClick={handleEdit}>编辑资料</button>
                </div>
              )}
            </div>
          )}

          {/* 我的订单 */}
          {activeTab === 'orders' && (
            <div className="orders-section">
              <h3>我的订单</h3>
              <div className="order-stats">
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">待付款</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">待发货</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">待收货</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">待评价</span>
                </div>
              </div>
              <div className="empty-orders">
                <p>暂无订单</p>
                <Link to="/" className="go-shopping-btn">去购物</Link>
              </div>
            </div>
          )}

          {/* 收货地址 */}
          {activeTab === 'address' && (
            <div className="address-section">
              <div className="address-header">
                <h3>收货地址</h3>
                <button 
                  className="add-address-btn"
                  onClick={() => {
                    setEditingAddress(null);
                    setAddressFormData({
                      name: '',
                      phone: '',
                      province: '',
                      city: '',
                      district: '',
                      detail: '',
                      isDefault: addresses.length === 0
                    });
                    setAddressErrors({});
                  }}
                >
                  添加地址
                </button>
              </div>
              
              {/* 地址表单 */}
              {(editingAddress !== null || editingAddress === null && addresses.length === 0) && (
                <div className="address-form">
                  <h4>{editingAddress ? '编辑地址' : '添加地址'}</h4>
                  
                  <div className="form-group">
                    <label htmlFor="addressName">收货人</label>
                    <input
                      type="text"
                      id="addressName"
                      value={addressFormData.name}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, name: e.target.value }));
                        if (addressErrors.name) {
                          setAddressErrors(prev => ({ ...prev, name: '' }));
                        }
                      }}
                      placeholder="请输入收货人姓名"
                      className={addressErrors.name ? 'error' : ''}
                    />
                    {addressErrors.name && <span className="error-text">{addressErrors.name}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="addressPhone">手机号</label>
                    <input
                      type="tel"
                      id="addressPhone"
                      value={addressFormData.phone}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, phone: e.target.value }));
                        if (addressErrors.phone) {
                          setAddressErrors(prev => ({ ...prev, phone: '' }));
                        }
                      }}
                      placeholder="请输入手机号"
                      className={addressErrors.phone ? 'error' : ''}
                    />
                    {addressErrors.phone && <span className="error-text">{addressErrors.phone}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="addressProvince">省份</label>
                    <input
                      type="text"
                      id="addressProvince"
                      value={addressFormData.province}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, province: e.target.value }));
                        if (addressErrors.province) {
                          setAddressErrors(prev => ({ ...prev, province: '' }));
                        }
                      }}
                      placeholder="请输入省份"
                      className={addressErrors.province ? 'error' : ''}
                    />
                    {addressErrors.province && <span className="error-text">{addressErrors.province}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="addressCity">城市</label>
                    <input
                      type="text"
                      id="addressCity"
                      value={addressFormData.city}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, city: e.target.value }));
                        if (addressErrors.city) {
                          setAddressErrors(prev => ({ ...prev, city: '' }));
                        }
                      }}
                      placeholder="请输入城市"
                      className={addressErrors.city ? 'error' : ''}
                    />
                    {addressErrors.city && <span className="error-text">{addressErrors.city}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="addressDistrict">区县</label>
                    <input
                      type="text"
                      id="addressDistrict"
                      value={addressFormData.district}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, district: e.target.value }));
                        if (addressErrors.district) {
                          setAddressErrors(prev => ({ ...prev, district: '' }));
                        }
                      }}
                      placeholder="请输入区县"
                      className={addressErrors.district ? 'error' : ''}
                    />
                    {addressErrors.district && <span className="error-text">{addressErrors.district}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="addressDetail">详细地址</label>
                    <textarea
                      id="addressDetail"
                      value={addressFormData.detail}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, detail: e.target.value }));
                        if (addressErrors.detail) {
                          setAddressErrors(prev => ({ ...prev, detail: '' }));
                        }
                      }}
                      placeholder="请输入详细地址"
                      rows="3"
                      className={addressErrors.detail ? 'error' : ''}
                    ></textarea>
                    {addressErrors.detail && <span className="error-text">{addressErrors.detail}</span>}
                  </div>
                  
                  <div className="form-group checkbox-group">
                    <input
                      type="checkbox"
                      id="addressDefault"
                      checked={addressFormData.isDefault}
                      onChange={(e) => {
                        setAddressFormData(prev => ({ ...prev, isDefault: e.target.checked }));
                      }}
                    />
                    <label htmlFor="addressDefault">设为默认地址</label>
                  </div>
                  
                  <div className="form-actions">
                    <button 
                      className="cancel-btn"
                      onClick={() => {
                        setEditingAddress(null);
                        setAddressErrors({});
                      }}
                    >
                      取消
                    </button>
                    <button 
                      className="save-btn"
                      onClick={() => {
                        const newErrors = {};
                        
                        if (!addressFormData.name) {
                          newErrors.name = '请输入收货人姓名';
                        }
                        
                        if (!addressFormData.phone) {
                          newErrors.phone = '请输入手机号';
                        } else if (!/^1[3-9]\d{9}$/.test(addressFormData.phone)) {
                          newErrors.phone = '请输入有效的手机号';
                        }
                        
                        if (!addressFormData.province) {
                          newErrors.province = '请输入省份';
                        }
                        
                        if (!addressFormData.city) {
                          newErrors.city = '请输入城市';
                        }
                        
                        if (!addressFormData.district) {
                          newErrors.district = '请输入区县';
                        }
                        
                        if (!addressFormData.detail) {
                          newErrors.detail = '请输入详细地址';
                        }
                        
                        if (Object.keys(newErrors).length > 0) {
                          setAddressErrors(newErrors);
                          return;
                        }
                        
                        if (editingAddress) {
                          updateAddress({ ...addressFormData, id: editingAddress.id });
                          alert('地址已更新');
                        } else {
                          addAddress(addressFormData);
                          alert('地址已添加');
                        }
                        
                        setEditingAddress(null);
                        setAddressErrors({});
                      }}
                    >
                      保存
                    </button>
                  </div>
                </div>
              )}
              
              {/* 地址列表 */}
              {addresses.length > 0 && editingAddress === null && (
                <div className="address-list">
                  {addresses.map(address => (
                    <div key={address.id} className={`address-item ${address.isDefault ? 'default' : ''}`}>
                      <div className="address-content">
                        <div className="address-header">
                          <span className="address-name">{address.name}</span>
                          <span className="address-phone">{address.phone}</span>
                          {address.isDefault && <span className="default-badge">默认</span>}
                        </div>
                        <div className="address-detail">
                          {address.province} {address.city} {address.district} {address.detail}
                        </div>
                      </div>
                      <div className="address-actions">
                        <button 
                          className="edit-address-btn"
                          onClick={() => {
                            setEditingAddress(address);
                            setAddressFormData(address);
                            setAddressErrors({});
                          }}
                        >
                          编辑
                        </button>
                        <button 
                          className="delete-address-btn"
                          onClick={() => {
                            if (window.confirm('确定要删除这个地址吗？')) {
                              deleteAddress(address.id);
                              alert('地址已删除');
                            }
                          }}
                        >
                          删除
                        </button>
                        {!address.isDefault && (
                          <button 
                            className="set-default-btn"
                            onClick={() => {
                              setDefaultAddress(address.id);
                              alert('已设为默认地址');
                            }}
                          >
                            设为默认
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 我的收藏 */}
          {activeTab === 'favorites' && (
            <div className="favorites-section">
              <h3>我的收藏</h3>
              {favorites.length > 0 ? (
                <div className="favorites-list">
                  {favorites.map(product => (
                    <div key={product.id} className="favorite-item">
                      <Link to={`/detail/${product.id}`} className="favorite-product">
                        <div className="favorite-image">
                          <LazyImage src={product.image} alt={product.name} />
                        </div>
                        <div className="favorite-info">
                          <h4 className="favorite-name">{product.name}</h4>
                          <div className="favorite-price">
                            <span className="current-price">¥{product.price}</span>
                            {product.originalPrice && (
                              <span className="original-price">¥{product.originalPrice}</span>
                            )}
                          </div>
                          <div className="favorite-rating">
                            <span className="stars">{"★".repeat(Math.floor(parseFloat(product.rating)))}☆</span>
                            <span className="review-count">({product.reviews}条评价)</span>
                          </div>
                        </div>
                      </Link>
                      <button 
                        className="remove-favorite-btn"
                        onClick={() => {
                          removeFavorite(product.id);
                          alert('已取消收藏');
                        }}
                        title="取消收藏"
                      >
                        删除
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-favorites">
                  <p>暂无收藏商品</p>
                  <Link to="/" className="go-shopping-btn">去购物</Link>
                </div>
              )}
            </div>
          )}

          {/* 优惠券 */}
          {activeTab === 'coupons' && (
            <div className="coupons-section">
              <div className="coupons-header">
                <h3>优惠券</h3>
                <button className="get-coupons-btn">去领取</button>
              </div>
              
              {/* 优惠券输入表单 */}
              <div className="coupon-input-form">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    if (couponError) {
                      setCouponError('');
                    }
                  }}
                  placeholder="输入优惠券代码"
                  className={couponError ? 'error' : ''}
                />
                <button 
                  className="redeem-btn"
                  onClick={() => {
                    if (!couponCode.trim()) {
                      setCouponError('请输入优惠券代码');
                      return;
                    }
                    
                    const mockCoupons = {
                      'NEW10': { name: '新人优惠券', amount: 10, minAmount: 0, type: 'fixed', validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) },
                      'SAVE20': { name: '满减优惠券', amount: 20, minAmount: 100, type: 'fixed', validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
                      'DISCOUNT10': { name: '九折优惠券', amount: 10, minAmount: 50, type: 'percent', validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) }
                    };
                    
                    const couponData = mockCoupons[couponCode.toUpperCase()];
                    if (couponData) {
                      addCoupon({
                        ...couponData,
                        code: couponCode.toUpperCase(),
                        used: false,
                        receivedAt: new Date()
                      });
                      setCouponCode('');
                      alert('优惠券领取成功！');
                    } else {
                      setCouponError('无效的优惠券代码');
                    }
                  }}
                >
                  兑换
                </button>
                {couponError && <span className="error-text">{couponError}</span>}
              </div>
              
              {/* 优惠券列表 */}
              {coupons.length > 0 ? (
                <div className="coupons-tabs">
                  <button 
                    className={`tab-btn ${activeCouponTab === 'available' ? 'active' : ''}`}
                    onClick={() => setActiveCouponTab('available')}
                  >
                    可使用
                  </button>
                  <button 
                    className={`tab-btn ${activeCouponTab === 'used' ? 'active' : ''}`}
                    onClick={() => setActiveCouponTab('used')}
                  >
                    已使用
                  </button>
                </div>
              ) : (
                <div className="empty-coupons">
                  <p>暂无优惠券</p>
                </div>
              )}
              
              {coupons.length > 0 && (
                <div className="coupons-list">
                  {coupons
                    .filter(coupon => activeCouponTab === 'available' ? !coupon.used : coupon.used)
                    .map(coupon => (
                      <div key={coupon.id} className={`coupon-item ${coupon.used ? 'used' : ''}`}>
                        <div className="coupon-content">
                          <div className="coupon-amount">
                            {coupon.type === 'fixed' ? `¥${coupon.amount}` : `${coupon.amount}%`}
                          </div>
                          <div className="coupon-info">
                            <div className="coupon-name">{coupon.name}</div>
                            <div className="coupon-condition">
                              {coupon.minAmount > 0 ? `满¥${coupon.minAmount}可用` : '无门槛'}
                            </div>
                            <div className="coupon-validity">
                              {coupon.used ? (
                                <span>已使用</span>
                              ) : (
                                <span>有效期至: {coupon.validUntil.toLocaleDateString()}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        {!coupon.used && (
                          <button 
                            className="delete-coupon-btn"
                            onClick={() => {
                              if (window.confirm('确定要删除这个优惠券吗？')) {
                                deleteCoupon(coupon.id);
                                alert('优惠券已删除');
                              }
                            }}
                          >
                            删除
                          </button>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default User;