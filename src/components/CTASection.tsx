/**
 * CTA 区域组件 - 苹果风格
 * 简洁设计，大量留白，蓝色 CTA
 */

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CTASection: React.FC = () => {
  const [containerRef, containerVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="py-20 md:py-32 px-6 bg-white">
      <div className="max-w-[980px] mx-auto">
        <div
          ref={containerRef}
          className={`text-center fade-in-section ${containerVisible ? 'is-visible' : ''}`}
        >
          {/* 标题 - 苹果风格大标题 */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-apple-dark mb-6">
            开始你的编程之旅
          </h2>

          {/* 副标题 */}
          <p className="text-xl md:text-2xl text-apple-gray mb-12 max-w-3xl mx-auto leading-relaxed font-normal">
            加入 50,000+ 开发者社区，探索无限编程资源和 AI 工具。
          </p>

          {/* CTA 按钮组 - 苹果风格蓝色按钮 */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="btn-primary btn-apple">
              浏览资源库
            </button>
            <button className="btn-secondary btn-apple">
              提交你的资源
            </button>
          </div>

          {/* 信任标识 - 苹果风格简洁文字 */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-apple-gray">
            <div className="flex items-center text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>完全免费</span>
            </div>
            <div className="flex items-center text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>无需注册</span>
            </div>
            <div className="flex items-center text-sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>每日更新</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
