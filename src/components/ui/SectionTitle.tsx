/**
 * SectionTitle 组件
 * 统一的 section 标题区域样式
 */

import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface SectionTitleProps {
  title: string;
  description: string;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, description, className = '' }) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`text-center max-w-3xl mx-auto mb-20 fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-apple-dark mb-6">
        {title}
      </h2>
      <p className="text-xl md:text-2xl text-apple-gray leading-relaxed font-normal">
        {description}
      </p>
    </div>
  );
};

export default React.memo(SectionTitle);
