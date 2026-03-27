// src/components/Carousel/Carousel.js
import React, { useState, useEffect, useRef } from 'react';
import './Carousel.css';

const Carousel = ({ images = [], autoPlay = true, interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  // 轮播图片数据
  const defaultImages = [
    {
      id: 1,
      src: 'https://picsum.photos/1200/400?random=1',
      alt: '夏季新品上市',
      link: '/category/women'
    },
    {
      id: 2,
      src: 'https://picsum.photos/1200/400?random=2',
      alt: '限时特惠',
      link: '/'
    },
    {
      id: 3,
      src: 'https://picsum.photos/1200/400?random=3',
      alt: '爆款推荐',
      link: '/category/shoes'
    },
    {
      id: 4,
      src: 'https://picsum.photos/1200/400?random=4',
      alt: '新品首发',
      link: '/category/beauty'
    }
  ];

  const carouselImages = images.length > 0 ? images : defaultImages;

  // 自动播放
  useEffect(() => {
    if (autoPlay) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
        );
      }, interval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoPlay, interval, carouselImages.length]);

  // 切换到上一张
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    );
  };

  // 切换到下一张
  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  // 点击指示器切换
  const handleIndicatorClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="carousel-container">
      <div className="carousel">
        {carouselImages.map((image, index) => (
          <div
            key={image.id}
            className={`carousel-item ${index === currentIndex ? 'active' : ''}`}
          >
            <a href={image.link} className="carousel-link">
              <img
                src={image.src}
                alt={image.alt}
                className="carousel-image"
              />
            </a>
          </div>
        ))}
      </div>

      {/* 导航按钮 */}
      <button
        className="carousel-btn carousel-btn-prev"
        onClick={handlePrev}
        aria-label="上一张"
      >
        <span className="carousel-icon">‹</span>
      </button>
      <button
        className="carousel-btn carousel-btn-next"
        onClick={handleNext}
        aria-label="下一张"
      >
        <span className="carousel-icon">›</span>
      </button>

      {/* 指示器 */}
      <div className="carousel-indicators">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => handleIndicatorClick(index)}
            aria-label={`切换到第${index + 1}张`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;