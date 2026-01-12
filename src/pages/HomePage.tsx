/**
 * 编程和 AI 资源整合平台首页
 * 苹果风格设计 - 简洁、大量留白、黑白灰配色
 */

import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductShowcase from '../components/ProductShowcase';
import NewsletterForm from '../components/NewsletterForm';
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

      {/* 订阅表单 */}
      <NewsletterForm />

      {/* CTA 区域 */}
      <CTASection />

      {/* 页脚 */}
      <Footer />
    </div>
  );
};

export default HomePage;
