/**
 * 统计卡片组件
 * 独立组件以正确使用 Hook
 */

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export interface StatItem {
  value: string;
  label: string;
}

interface StatCardProps {
  stat: StatItem;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, index }) => {
  // 在组件顶层正确使用 Hook
  const [statRef, statVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={statRef}
      className={`text-center fade-in-section ${statVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${0.1 * index}s` }}
    >
      <div className="text-4xl md:text-5xl font-semibold text-apple-dark mb-2">
        {stat.value}
      </div>
      <div className="text-apple-gray text-lg">
        {stat.label}
      </div>
    </div>
  );
};

export default React.memo(StatCard);
