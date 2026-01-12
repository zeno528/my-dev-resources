/**
 * 统一的类型定义文件
 * 集中管理所有项目类型
 */

// 导航链接
export interface NavLink {
  name: string;
  href: string;
}

// 产品功能
export interface ProductFeature {
  title: string;
  description: string;
  highlights: string[];
  reverse?: boolean;
}

// 统计数据
export interface StatItem {
  value: string;
  label: string;
}

// 特性
export interface Feature {
  title: string;
  description: string;
}

// CTA 按钮
export interface CTAButton {
  text: string;
  primary?: boolean;
  onClick?: () => void;
}

// 兴趣选项
export interface InterestOption {
  id: string;
  label: string;
}

// 滚动动画选项
export interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}
