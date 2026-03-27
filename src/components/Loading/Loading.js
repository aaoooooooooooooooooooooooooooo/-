// src/components/Loading/Loading.js
import React from 'react';
import './Loading.css';

const Loading = ({ size = 'medium', text = '加载中...' }) => {
  return (
    <div className={`loading-container loading-${size}`}>
      <div className="spinner"></div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default Loading;