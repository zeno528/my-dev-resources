/**
 * 顶部导航栏组件 - 苹果风格
 * 设计参考：https://www.apple.com.cn/
 *
 * 核心特点：
 * - 固定定位，高度 56px
 * - 半透明白色背景 + 毛玻璃效果
 * - 平滑颜色过渡动画 (0.32s cubic-bezier)
 * - 无边框，简洁设计
 * - 导航项 hover 时颜色加深
 * - 搜索展开功能
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { NavLink } from '../types';
import { CodeAILogoIcon, SearchIcon, ShoppingBagIcon, MenuIcon, CloseIcon } from './icons';

const navItems: NavLink[] = [
  { name: '资源', href: '#resources' },
  { name: '教程', href: '#tutorials' },
  { name: '工具', href: '#tools' },
  { name: '社区', href: '#community' },
];

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  // 打开搜索框
  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
    // 延迟聚焦，等待动画完成
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 100);
  }, []);

  // 关闭搜索框
  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  // ESC 键关闭搜索框
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isSearchOpen, closeSearch]);

  // 点击外部关闭搜索框
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      // 检查点击目标是否在搜索框容器外
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        closeSearch();
      }
    };

    // 只在搜索框打开时添加监听
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isSearchOpen, closeSearch]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[9999]"
        style={{
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'saturate(1.8) blur(20px)',
          WebkitBackdropFilter: 'saturate(1.8) blur(20px)',
          borderBottom: 'none',
        }}
      >
        <div className="max-w-[980px] mx-auto px-6">
          {/* 导航高度：56px */}
          <div className="flex items-center justify-between" style={{ height: '56px' }}>
            {/* Logo - 苹果风格：19px 字体，600 字重 */}
            <div className="flex-shrink-0 cursor-pointer">
              <a
                href="#"
                className="flex items-center"
                style={{
                  color: 'rgba(0, 0, 0, 0.8)',
                  fontSize: '19px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'all 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgb(0, 0, 0)';
                  e.currentTarget.style.transform = 'scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(0, 0, 0, 0.8)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <CodeAILogoIcon className="w-5 h-5" />
                <span className="ml-1.5">HelloHub</span>
              </a>
            </div>

            {/* 桌面端导航菜单 - 14px 字体，悬停加粗效果 */}
            <div className="hidden md:flex items-center">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="mx-5"
                  style={{
                    color: 'rgba(0, 0, 0, 0.8)',
                    fontSize: '14px',
                    fontWeight: 400,
                    textDecoration: 'none',
                    transition: 'all 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'rgb(0, 0, 0)';
                    e.currentTarget.style.fontWeight = '500';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(0, 0, 0, 0.8)';
                    e.currentTarget.style.fontWeight = '400';
                  }}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* 右侧图标组 - 悬停缩放效果 */}
            <div className="flex items-center">
              {/* 搜索图标 - 点击打开搜索框 */}
              <button
                className="mr-5 cursor-pointer"
                style={{
                  color: 'rgba(0, 0, 0, 0.8)',
                  transition: 'all 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                }}
                aria-label="Search"
                onClick={openSearch}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgb(0, 0, 0)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(0, 0, 0, 0.8)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <SearchIcon />
              </button>

              {/* 购物袋图标 */}
              <button
                className="cursor-pointer"
                style={{
                  color: 'rgba(0, 0, 0, 0.8)',
                  transition: 'all 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                }}
                aria-label="Shopping bag"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgb(0, 0, 0)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(0, 0, 0, 0.8)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <ShoppingBagIcon />
              </button>

              {/* 移动端菜单按钮 */}
              <button
                onClick={toggleMobileMenu}
                className="ml-5 md:block hidden cursor-pointer"
                style={{
                  color: 'rgba(0, 0, 0, 0.8)',
                  transition: 'all 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                }}
                aria-label="Toggle menu"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgb(0, 0, 0)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(0, 0, 0, 0.8)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>

          {/* 移动端菜单 - 苹果风格 */}
          {isMobileMenuOpen && (
            <div
              className="md:hidden"
              style={{
                borderTop: '1px solid rgb(217, 217, 217)',
              }}
            >
              <div className="py-4">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-2"
                    style={{
                      color: 'rgba(0, 0, 0, 0.8)',
                      fontSize: '17px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'color 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'rgb(0, 0, 0)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(0, 0, 0, 0.8)'}
                    onClick={closeMobileMenu}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* 搜索展开层 - 苹果风格 */}
      {isSearchOpen && (
        <div
          ref={searchContainerRef}
          className="fixed top-0 left-0 right-0 z-[99999]"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'saturate(1.8) blur(20px)',
            WebkitBackdropFilter: 'saturate(1.8) blur(20px)',
            height: '56px',
            animation: 'searchSlideDown 0.32s cubic-bezier(0.4, 0, 0.6, 1)',
          }}
        >
          <div className="max-w-[980px] mx-auto px-6 h-full flex items-center">
            {/* 搜索图标 */}
            <span style={{ color: 'rgba(0, 0, 0, 0.5)' }} className="mr-3">
              <SearchIcon className="w-4 h-4" />
            </span>

            {/* 搜索输入框 */}
            <input
              ref={searchInputRef}
              type="text"
              placeholder="搜索 HelloHub"
              className="flex-1 bg-transparent outline-none"
              style={{
                fontSize: '17px',
                color: 'rgb(0, 0, 0)',
                border: 'none',
                height: '100%',
              }}
            />

            {/* 关闭按钮 */}
            <button
              onClick={closeSearch}
              className="ml-3 cursor-pointer"
              style={{
                color: 'rgba(0, 0, 0, 0.5)',
                background: 'none',
                border: 'none',
                padding: '4px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'rgb(0, 0, 0)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(0, 0, 0, 0.5)'}
              aria-label="Close search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* 搜索动画 CSS */}
      <style>{`
        @keyframes searchSlideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
