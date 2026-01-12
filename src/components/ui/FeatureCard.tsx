/**
 * FeatureCard 组件
 * 统一的特性卡片样式
 */

import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { CheckIcon } from '../icons';

export interface Feature {
  title: string;
  description: string;
}

interface FeatureCardProps {
  feature: Feature;
  index?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, index = 0 }) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className="apple-card p-10 bg-white hover-lift scale-in"
      style={{ transitionDelay: `${0.1 * index}s` }}
    >
      <div className={`flex items-start space-x-4 ${isVisible ? 'is-visible' : ''}`}>
        <div className="flex-shrink-0 mt-1">
          <CheckIcon className="w-6 h-6 text-apple-blue" />
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-apple-dark mb-3">
            {feature.title}
          </h3>
          <p className="text-base md:text-lg text-apple-gray leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default React.memo(FeatureCard);
