/**
 * 编程爱好者资源收集网站首页
 * 展示最新、热门的编程资源
 * 苹果风格设计 - 简洁、大量留白、黑白灰配色
 */

import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductShowcase from '../components/ProductShowcase';
import LatestResources from '../components/LatestResources';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* 顶部导航栏 */}
      <Navbar />

      {/* Hero 区域 */}
      <Hero />

      {/* 特性展示区 */}
      <Features />

      {/* 产品展示区 */}
      <ProductShowcase />

      {/* 最新资源推荐 */}
      <LatestResources />

      {/* CTA 区域 */}
      <CTASection />

      {/* 页脚 */}
      <Footer />
    </div>
  );
};

export default HomePage;
