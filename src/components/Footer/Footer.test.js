// src/components/Footer/Footer.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Footer from './Footer';

describe('Footer Component', () => {
  test('renders without crashing', () => {
    render(<Footer />);
    expect(screen.getByText(/shop/i)).toBeInTheDocument();
  });

  test('displays copyright information', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear} SHOP`, 'i'))).toBeInTheDocument();
  });

  test('contains social media icons', () => {
    render(<Footer />);
    // 检查是否包含至少一个社交媒体图标（Facebook）
    expect(screen.getByRole('link', { name: /facebook/i })).toBeInTheDocument();
  });

  test('has theme toggle button', () => {
    render(<Footer />);
    expect(screen.getByRole('button', { name: /toggle theme/i })).toBeInTheDocument();
  });

  test('shows back to top button on scroll (simulated)', () => {
    // 模拟滚动事件
    window.scrollY = 400;
    window.dispatchEvent(new Event('scroll'));
    
    render(<Footer />);
    expect(screen.getByRole('button', { name: /back to top/i })).toBeInTheDocument();
  });
});