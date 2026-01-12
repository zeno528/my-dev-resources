/**
 * 产品展示区组件 - 苹果风格
 * 左右交替布局，简洁卡片，大量留白
 */

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProductFeatureItem, { ProductFeature } from './ProductFeatureItem';
import StatCard, { StatItem } from './StatCard';

const ProductShowcase: React.FC = () => {
  const productFeatures: ProductFeature[] = [
    {
      title: '海量编程资源',
      description: '整合全球优质编程教程、实战项目、技术文档。涵盖 Python、JavaScript、Go、Rust 等主流编程语言，从入门到精通全覆盖。',
      highlights: ['5000+ 编程教程', '1000+ 实战项目', '每日更新资源', '多语言支持'],
    },
    {
      title: 'AI 工具大全',
      description: '收录最新最热的 AI 工具和服务，包括 ChatGPT、Claude、Midjourney、Stable Diffusion 等。提供详细使用教程和最佳实践指南。',
      highlights: ['200+ AI 工具收录', '使用教程合集', '提示词工程', '应用案例分享'],
      reverse: true,
    },
  ];

  const stats: StatItem[] = [
    { value: '5000+', label: '编程资源' },
    { value: '200+', label: 'AI 工具' },
    { value: '50K+', label: '活跃用户' },
    { value: '1000+', label: '实战项目' },
  ];

  // 使用滚动动画
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="products" className="py-20 md:py-32 px-6 bg-white">
      <div className="max-w-[980px] mx-auto">
        {/* 标题区域 - 苹果风格居中 */}
        <div
          ref={titleRef}
          className={`text-center max-w-3xl mx-auto mb-20 fade-in-section ${titleVisible ? 'is-visible' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-apple-dark mb-6">
            资源类型
          </h2>
          <p className="text-xl md:text-2xl text-apple-gray leading-relaxed font-normal">
            无论是学习编程还是探索 AI 工具，这里都有你需要的资源。
          </p>
        </div>

        {/* 产品功能展示 - 使用独立组件 */}
        {productFeatures.map((feature, index) => (
          <ProductFeatureItem key={index} feature={feature} index={index} />
        ))}

        {/* 数据统计 - 苹果风格 */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
