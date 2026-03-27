// src/components/ErrorBoundary/ErrorBoundary.js
import React, { Component } from 'react';
import './ErrorBoundary.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    // 更新状态，下次渲染将显示错误界面
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // 捕获错误信息
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
    this.setState({ errorInfo });
  }

  resetError = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      // 自定义错误界面
      return (
        <div className="error-boundary">
          <div className="error-content">
            <h2>抱歉，页面出现了错误</h2>
            <p>我们正在努力修复这个问题，请稍后再试。</p>
            {this.state.error && (
              <div className="error-details">
                <h3>错误信息：</h3>
                <pre>{this.state.error.toString()}</pre>
              </div>
            )}
            <button 
              className="retry-button"
              onClick={this.resetError}
            >
              重试
            </button>
            <a 
              href="/" 
              className="home-button"
            >
              返回首页
            </a>
          </div>
        </div>
      );
    }

    // 正常渲染子组件
    return this.props.children;
  }
}

export default ErrorBoundary;