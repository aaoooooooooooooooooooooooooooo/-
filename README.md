# 淘宝风格电商网站

这是一个基于React 18.2.0开发的现代化电商网站，采用淘宝风格设计，具备完整的电商功能和良好的用户体验。

## 项目特点

淘宝风格UI设计 采用橙色主题 #ff4400，提供熟悉的用户体验。完整的电商功能 商品展示、搜索、购物车、订单、支付等核心功能。响应式设计 适配移动端和桌面端，提供良好的跨设备体验。性能优化 图片懒加载、无限滚动、代码分割等优化措施。状态管理 使用Context API + useReducer进行状态管理。用户体验 加载状态、错误处理、页面过渡动画等细节处理。

## 技术栈

前端框架 React 18.2.0。路由 React Router DOM 7.13.1。状态管理 Context API + useReducer。样式 CSS 使用CSS变量和模块化样式。性能优化 React.lazy + Suspense 代码分割，Intersection Observer 图片懒加载，数据缓存策略，无限滚动加载。

## 核心功能

1. 商品展示与浏览

淘宝风格首页 轮播图、商品推荐、分类导航。商品分类展示 女装、男装、鞋靴等。商品搜索功能 支持实时搜索建议。多维度筛选 价格区间、品牌、销量、评分。多种排序方式 价格从低到高、从高到低、销量、最新上架。

2. 购物车功能

添加商品到购物车。修改商品数量。删除商品。清空购物车。价格自动计算和总计。

3. 商品详情

商品图片展示。颜色选择器。完整评价系统 评分分布、评价列表。相关商品推荐。收藏功能。

4. 用户系统

登录/注册功能。用户中心 个人信息、订单、地址、收藏、优惠券。地址管理 增删改查、默认地址设置。收藏夹管理。

5. 订单管理

创建订单。订单状态跟踪 待支付、已支付、配送中、已送达。订单筛选和查看。

6. 支付系统

支付宝支付 沙箱环境模拟。微信支付 模拟。完整支付流程。

7. 优惠券系统

优惠券领取。优惠券使用。优惠券管理。

## 安装和运行

安装依赖

npm install

启动开发服务器

npm start

项目将在 http://localhost:3000 上运行

构建生产版本

npm run build

运行测试

npm test

## 项目结构

src/

components/

Carousel/

CategoryNav/

ErrorBoundary/

Filter/

Footer/

Header/

Layout/

LazyImage/

Loading/

ProductGrid/

Transition/

context/

AddressContext.js

CartContext.js

CouponsContext.js

FavoritesContext.js

OrderContext.js

UserContext.js

pages/

Cart.js

Category.js

Detail.js

Home.js

Login.js

Order.js

Orders.js

Payment.js

PaymentSuccess.js

Register.js

Search.js

User.js

styles/

reset.css

variables.css

App.js

index.css

index.js

## 设计规范

颜色主题

主色调 #ff4400

背景色 #f5f5f5

文字颜色 #333333

辅助色 #6c757d

响应式设计

移动端 < 768px

平板 768px - 1024px

桌面端 > 1024px

## 功能清单

已实现功能

首页轮播图

商品分类导航

商品搜索

多维度筛选

商品详情页

购物车管理

用户登录/注册

订单管理

地址管理

收藏功能

优惠券系统

支付系统

响应式设计

图片懒加载

无限滚动

性能优化

代码分割

图片懒加载

数据缓存

无限滚动

错误边界

加载状态

## 项目亮点

完整的电商功能 包含商品展示、搜索、分类、购物车、详情等核心功能。淘宝风格UI 采用橙色主题，提供熟悉的用户体验。优秀的用户体验 加载状态、错误处理、过渡动画等细节处理。性能优化 多种性能优化措施，提升应用加载速度和运行效率。响应式设计 适配各种屏幕尺寸，提供良好的移动端体验。代码质量 组件化架构，代码结构清晰，易于维护和扩展。

## 开发说明

数据存储

项目使用localStorage进行数据持久化，包括：

用户信息

购物车数据

订单记录

收藏商品

收货地址

优惠券

模拟数据

由于是前端演示项目，所有数据均为模拟数据，包括：

商品列表

商品详情

用户评价

分类数据

## 开发环境

Node.js >= 14.0.0

npm >= 6.0.0

React >= 18.0.0

## License

MIT

## 贡献

欢迎提交Issue和Pull Request。

注意 这是一个前端演示项目，所有支付功能均为模拟实现，不涉及真实的支付流程。