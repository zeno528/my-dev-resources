/**
 * 资源订阅表单组件 - 苹果风格
 * 简洁的表单设计，微妙边框，大量留白
 */

import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const NewsletterForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // 使用滚动动画
  const [containerRef, containerVisible] = useScrollAnimation({ threshold: 0.1 });

  const interestOptions = [
    { id: 'python', label: 'Python 教程' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'ai-tools', label: 'AI 工具' },
    { id: 'opensource', label: '开源项目' },
    { id: 'tutorials', label: '实战教程' },
    { id: 'career', label: '职业发展' },
  ];

  const handleInterestToggle = (interestId: string) => {
    setInterests((prev) =>
      prev.includes(interestId)
        ? prev.filter((id) => id !== interestId)
        : [...prev, interestId]
    );
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 验证邮箱
    if (!email) {
      setError('请输入邮箱地址');
      return;
    }

    if (!validateEmail(email)) {
      setError('请输入有效的邮箱地址');
      return;
    }

    // 验证兴趣选择
    if (interests.length === 0) {
      setError('请至少选择一个感兴趣的领域');
      return;
    }

    setIsSubmitting(true);

    // 模拟 API 调用
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // 3秒后重置表单
    setTimeout(() => {
      setIsSuccess(false);
      setEmail('');
      setInterests([]);
    }, 3000);
  };

  return (
    <section className="py-20 md:py-32 px-6 bg-apple-light">
      <div
        ref={containerRef}
        className={`max-w-[980px] mx-auto fade-in-section ${containerVisible ? 'is-visible' : ''}`}
      >
        {/* 标题区域 - 苹果风格居中 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-apple-dark mb-6">
            订阅资源更新
          </h2>
          <p className="text-xl md:text-2xl text-apple-gray leading-relaxed font-normal">
            每周精选优质编程教程和 AI 工具，直接发送到您的邮箱
          </p>
        </div>

        {/* 表单卡片 - 苹果风格简洁设计 */}
        <div className="apple-card bg-white p-10 md:p-16">
          <form onSubmit={handleSubmit}>
            {/* 邮箱输入 - 苹果风格 */}
            <div className="mb-10">
              <label htmlFor="email" className="block text-sm font-medium text-apple-gray mb-3">
                邮箱地址
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-5 py-4 bg-apple-light border border-apple-gray/30 rounded-xl focus:border-apple-blue focus:ring-2 focus:ring-apple-blue/20 transition-all duration-200 outline-none text-apple-dark placeholder-apple-gray/50 text-lg"
                disabled={isSubmitting || isSuccess}
              />
            </div>

            {/* 兴趣选择 - 苹果风格简洁按钮 */}
            <div className="mb-10">
              <label className="block text-sm font-medium text-apple-gray mb-4">
                选择你感兴趣的领域
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleInterestToggle(option.id)}
                    disabled={isSubmitting || isSuccess}
                    className={`px-6 py-4 rounded-xl border transition-all duration-200 text-left font-medium text-base ${
                      interests.includes(option.id)
                        ? 'border-apple-blue bg-apple-blue text-white'
                        : 'border-apple-gray/20 hover:border-apple-gray/40 bg-white text-apple-dark'
                    } ${isSubmitting || isSuccess ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 错误提示 - 苹果风格 */}
            {error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-red-700 text-sm">{error}</span>
                </div>
              </div>
            )}

            {/* 成功提示 - 苹果风格 */}
            {isSuccess && (
              <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-green-700 text-sm font-medium">
                    订阅成功！我们会将最新资源发送到您的邮箱
                  </span>
                </div>
              </div>
            )}

            {/* 提交按钮 - 苹果风格蓝色按钮 */}
            <button
              type="submit"
              disabled={isSubmitting || isSuccess}
              className={`w-full btn-primary btn-apple text-lg ${
                isSubmitting || isSuccess ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  提交中...
                </span>
              ) : isSuccess ? (
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  已订阅
                </span>
              ) : (
                '立即订阅'
              )}
            </button>

            {/* 隐私说明 - 苹果风格简洁文字 */}
            <p className="mt-6 text-center text-sm text-apple-gray">
              我们尊重您的隐私，随时可以取消订阅。查看我们的{' '}
              <a href="#" className="text-apple-blue hover:underline">
                隐私政策
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterForm;
