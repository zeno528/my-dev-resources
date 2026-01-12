/**
 * 图标组件库
 * 集中管理所有 SVG 图标
 */

import React from 'react';

interface IconProps {
  className?: string;
}

// 搜索图标
export const SearchIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
  </svg>
);

// 购物袋图标
export const ShoppingBagIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M4 2a1 1 0 011 1v1.5a1.5 1.5 0 01-1 1.41V8a6 6 0 0112 0V5.91a1.5 1.5 0 01-1-1.41V3a1 1 0 011-1h5a1 1 0 011 1v1.5a1.5 1.5 0 01-1 1.41V8a6 6 0 0112 0V5.91a1.5 1.5 0 01-1-1.41V3a1 1 0 011-1h5zM8 8a1 1 0 100 2 1 1 0 000-2zm4 0a1 1 0 100 2 1 1 0 000-2z" />
  </svg>
);

// 菜单图标（汉堡）
export const MenuIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
  </svg>
);

// 关闭图标（X）
export const CloseIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

// 对勾图标
export const CheckIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

// HelloHub Logo 图标
export const CodeAILogoIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 17 17" fill="currentColor">
    <path d="M8.5 1.5C7.25 1.5 6.25 2.5 6.25 3.75C6.25 5 7.25 6 8.5 6C9.75 6 10.75 5 10.75 3.75C10.75 2.5 9.75 1.5 8.5 1.5ZM8.5 6C7.25 6 6.25 6.75 6.25 7.5C6.25 8.25 7.25 9 8.5 9C9.75 9 10.75 8.25 10.75 7.5C10.75 6.75 9.75 6 8.5 6ZM13.25 10.5C13.25 10.5 12 10.5 11 10.5C10 10.5 9.5 11 9.5 11.5C9.5 12 10 12.5 11 12.5C12 12.5 13.25 12.5 13.25 10.5ZM3.5 10.5C3.5 10.5 4.75 10.5 5.25 10.5C6.25 10.5 6.75 11 6.75 11.5C6.75 12 6.25 12.5 5.25 12.5C4.75 12.5 3.5 12.5 3.5 10.5Z"/>
  </svg>
);
