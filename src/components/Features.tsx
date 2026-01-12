/**
 * 特性展示区组件 - 苹果风格
 * 简洁的白色卡片，微妙阴影，大量留白
 */

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionTitle from './ui/SectionTitle';
import { CheckIcon } from './icons';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      title: '智能搜索',
      description: 'AI 驱动的搜索引擎，快速定位你需要的编程资源和学习材料。',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      title: '资源分类',
      description: '按语言、框架、难度等多维度分类，轻松找到适合的学习路径。',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: '质量筛选',
      description: '专家团队人工审核，确保每个资源都是高质量、可信赖的内容。',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: '学习路径',
      description: '个性化学习计划推荐，根据你的水平和目标定制最优学习路径。',
    },
  ];

  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="features" className="py-20 md:py-32 px-6 bg-white">
      <div className="max-w-[980px] mx-auto">
        {/* 使用通用 SectionTitle 组件 */}
        <SectionTitle
          title="为什么选择我们"
          description="整合全球优质编程和 AI 资源，让学习更高效，让开发更简单。"
        />

        {/* 特性卡片网格 - 苹果风格 2x2 布局 */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 fade-in-section ${gridVisible ? 'is-visible' : ''}`}
          style={{ transitionDelay: '0.2s' }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className={`apple-card p-10 bg-white hover-lift scale-in ${gridVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${0.1 * index}s` }}
            >
              {/* 图标 - 苹果风格深色背景 */}
              <div className="w-12 h-12 bg-apple-dark rounded-xl flex items-center justify-center mb-6">
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>

              {/* 标题 */}
              <h3 className="text-2xl font-semibold text-apple-dark mb-3">
                {feature.title}
              </h3>

              {/* 描述 */}
              <p className="text-lg text-apple-gray leading-relaxed font-normal">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* 底部 CTA - 苹果风格蓝色按钮 */}
        <div className="mt-20 text-center fade-in-section" style={{ transitionDelay: '0.6s' }}>
          <button className="btn-primary btn-apple">
            开始探索资源
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
