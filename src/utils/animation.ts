/**
 * 动画工具函数
 */

/**
 * 计算动画延迟时间
 * @param index - 元素索引
 * @param baseDelay - 基础延迟时间（秒）
 * @returns CSS transitionDelay 值
 */
export const getTransitionDelay = (index: number, baseDelay: number = 0.1): string => {
  return `${baseDelay * index}s`;
};

/**
 * 计算交错动画延迟
 * @param index - 元素索引
 * @param staggerDelay - 交错延迟时间（毫秒）
 * @returns 延迟时间（毫秒）
 */
export const getStaggerDelay = (index: number, staggerDelay: number = 100): number => {
  return index * staggerDelay;
};
