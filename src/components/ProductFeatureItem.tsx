/**
 * 产品功能展示项组件
 * 独立组件以正确使用 Hook
 */

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export interface ProductFeature {
  title: string;
  description: string;
  highlights: string[];
  reverse?: boolean;
}

interface ProductFeatureItemProps {
  feature: ProductFeature;
  index: number;
}

const ProductFeatureItem: React.FC<ProductFeatureItemProps> = ({ feature, index }) => {
  // 在组件顶层正确使用 Hook
  const [contentRef, contentVisible] = useScrollAnimation({ threshold: 0.1 });
  const [cardRef, cardVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      className={`mb-24 last:mb-0 ${
        feature.reverse ? 'md:flex-row-reverse' : ''
      } flex flex-col md:flex-row items-center gap-8 md:gap-16`}
      style={{ transitionDelay: `${0.1 * index}s` }}
    >
      {/* 左侧：内容 */}
      <div ref={contentRef} className={`flex-1 fade-in-section ${contentVisible ? 'is-visible' : ''}`}>
        <h3 className="text-3xl md:text-4xl font-semibold text-apple-dark mb-6">
          {feature.title}
        </h3>
        <p className="text-lg md:text-xl text-apple-gray mb-8 leading-relaxed font-normal">
          {feature.description}
        </p>

        {/* 功能亮点列表 - 苹果风格 */}
        <ul className="space-y-4 mb-8">
          {feature.highlights.map((highlight, idx) => (
            <li key={idx} className="flex items-center">
              <svg className="w-5 h-5 text-apple-blue mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-apple-gray text-lg">{highlight}</span>
            </li>
          ))}
        </ul>

        {/* 了解更多按钮 - 苹果风格蓝色链接 */}
        <button className="text-apple-blue hover:underline text-lg font-medium transition-all duration-200 cursor-pointer">
          深入了解 →
        </button>
      </div>

      {/* 右侧：产品预览 */}
      <div ref={cardRef} className={`flex-1 scale-in ${cardVisible ? 'is-visible' : ''}`}>
        <div className="apple-card bg-apple-light p-12">
          {/* 产品界面卡片 - 简洁设计 */}
          <div className="bg-white rounded-2xl overflow-hidden">
            {/* 内容区域 */}
            <div className="p-8">
              {/* 简化的界面元素 */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="h-3 bg-apple-gray/30 rounded w-1/3"></div>
                  <div className="h-3 bg-apple-blue/30 rounded w-1/4"></div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="aspect-square bg-apple-light rounded-xl"></div>
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-apple-gray/20 rounded w-full"></div>
                  <div className="h-2 bg-apple-gray/20 rounded w-5/6"></div>
                  <div className="h-2 bg-apple-gray/20 rounded w-4/6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductFeatureItem);
