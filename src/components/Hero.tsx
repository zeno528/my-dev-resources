/**
 * Hero 区域组件 - 苹果风格
 * 大标题、大量留白、简洁设计
 * 包含自动播放的存钱罐动画视频
 */

import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hero 区域在页面顶部，需要立即显示，不需要滚动触发
  useEffect(() => {
    // 立即触发所有 hero 区域内的动画元素
    const heroElements = document.querySelectorAll('.fade-in-section, .scale-in');
    heroElements.forEach(el => {
      (el as HTMLElement).classList.add('is-visible');
    });

    // 确保视频自动播放
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log('视频自动播放失败，可能需要用户交互:', err);
      });
    }
  }, []);

  return (
    <section className="pt-20 pb-16 md:pt-32 md:pb-24 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        {/* 两列布局：左侧文字，右侧视频 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左侧：文字内容 */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* 主标题 - 苹果风格超大标题 */}
            <h1 className="hero-title text-apple-dark mb-6 fade-in-section">
              编程与 AI
              <br />
              <span className="text-apple-gray">完美融合</span>
            </h1>

            {/* 副标题 - 简洁描述 */}
            <p className="hero-subtitle text-apple-gray mb-8 max-w-xl mx-auto lg:mx-0 fade-in-section" style={{ transitionDelay: '0.1s' }}>
              整合全球优质编程教程、开源项目和 AI 工具。
              <br className="hidden md:inline" />
              让学习更简单，让开发更高效。
            </p>

            {/* CTA 按钮组 - 苹果风格蓝色按钮 */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12 fade-in-section" style={{ transitionDelay: '0.2s' }}>
              <button className="btn-primary btn-apple">
                浏览资源库
              </button>
              <button className="btn-secondary btn-apple">
                了解更多
              </button>
            </div>

            {/* 信任标识 - 简洁文字 */}
            <div className="fade-in-section" style={{ transitionDelay: '0.3s' }}>
              <p className="text-sm text-apple-gray mb-4">
                被全球 50,000+ 开发者信赖使用
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-8">
                <div className="text-lg font-semibold text-apple-gray">GitHub</div>
                <div className="text-lg font-semibold text-apple-gray">Stack Overflow</div>
                <div className="text-lg font-semibold text-apple-gray">Python</div>
                <div className="text-lg font-semibold text-apple-gray">React</div>
                <div className="text-lg font-semibold text-apple-gray">OpenAI</div>
              </div>
            </div>
          </div>

          {/* 右侧：视频 */}
          <div className="order-1 lg:order-2 flex justify-center scale-in" style={{ transitionDelay: '0.4s' }}>
            <video
              ref={videoRef}
              src="/293380.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-[500px] aspect-auto object-contain"
              style={{
                border: 'none',
                outline: 'none',
                boxShadow: 'none',
                background: 'transparent'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
