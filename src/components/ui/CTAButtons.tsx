/**
 * CTAButtons 组件
 * 统一的 CTA 按钮组样式
 */

import React from 'react';

interface CTAButton {
  text: string;
  primary?: boolean;
  onClick?: () => void;
}

interface CTAButtonsProps {
  buttons: CTAButton[];
  className?: string;
}

const CTAButtons: React.FC<CTAButtonsProps> = ({ buttons, className = '' }) => {
  return (
    <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${className}`}>
      {buttons.map((btn, index) => (
        <button
          key={index}
          onClick={btn.onClick}
          className={btn.primary ? 'btn-primary btn-apple' : 'btn-secondary btn-apple'}
        >
          {btn.text}
        </button>
      ))}
    </div>
  );
};

export default React.memo(CTAButtons);
