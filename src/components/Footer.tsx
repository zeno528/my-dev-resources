/**
 * 页脚组件 - 苹果风格
 * 简洁的链接布局，大量留白
 */

import React from 'react';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: '产品',
      links: [
        { name: '功能特性', href: '#features' },
        { name: '解决方案', href: '#solutions' },
        { name: '价格方案', href: '#pricing' },
      ],
    },
    {
      title: '资源',
      links: [
        { name: '帮助中心', href: '#help' },
        { name: '开发者 API', href: '#api' },
        { name: '社区论坛', href: '#community' },
      ],
    },
    {
      title: '公司',
      links: [
        { name: '关于我们', href: '#about' },
        { name: '加入我们', href: '#careers' },
        { name: '联系方式', href: '#contact' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
    { name: 'GitHub', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
  ];

  return (
    <footer className="bg-apple-light text-apple-gray border-t border-apple-gray/20">
      <div className="max-w-[980px] mx-auto px-6">
        {/* 主要内容区 - 苹果风格简洁布局 */}
        <div className="py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
            {/* Logo 和描述 */}
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                {/* 苹果 Logo */}
                <svg className="w-5 h-5 text-apple-dark" viewBox="0 0 17 17" fill="currentColor">
                  <path d="M8.5 1.5C7.25 1.5 6.25 2.5 6.25 3.75C6.25 5 7.25 6 8.5 6C9.75 6 10.75 5 10.75 3.75C10.75 2.5 9.75 1.5 8.5 1.5ZM8.5 6C7.25 6 6.25 6.75 6.25 7.5C6.25 8.25 7.25 9 8.5 9C9.75 9 10.75 8.25 10.75 7.5C10.75 6.75 9.75 6 8.5 6ZM13.25 10.5C13.25 10.5 12 10.5 11 10.5C10 10.5 9.5 11 9.5 11.5C9.5 12 10 12.5 11 12.5C12 12.5 13.25 12.5 13.25 10.5ZM3.5 10.5C3.5 10.5 4.75 10.5 5.25 10.5C6.25 10.5 6.75 11 6.75 11.5C6.75 12 6.25 12.5 5.25 12.5C4.75 12.5 3.5 12.5 3.5 10.5Z"/>
                </svg>
                <span className="text-lg font-semibold text-apple-dark">
                  HelloHub
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                整合全球优质编程和 AI 资源，让学习更高效。
              </p>

              {/* 社交链接 - 苹果风格 */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-10 h-10 rounded-lg bg-white border border-apple-gray/20 hover:border-apple-gray/40 flex items-center justify-center transition-all duration-200 cursor-pointer"
                    aria-label={social.name}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* 链接分组 - 苹果风格 */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-apple-dark font-semibold mb-4 text-sm">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm hover:text-apple-dark transition-colors duration-200 cursor-pointer"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 底部栏 - 苹果风格简洁 */}
        <div className="py-6 border-t border-apple-gray/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* 版权信息 */}
            <p className="text-sm">
              © 2026 HelloHub. 保留所有权利。
            </p>

            {/* 语言和地区 */}
            <div className="flex items-center space-x-6 text-sm">
              <button className="hover:text-apple-dark transition-colors duration-200 cursor-pointer flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                中文
              </button>
              <button className="hover:text-apple-dark transition-colors duration-200 cursor-pointer flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                全球
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
