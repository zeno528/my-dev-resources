/**
 * 最新资源推荐组件 - 苹果风格
 * 展示最新收藏的编程资源
 * 支持分页功能
 */

import React, { useState, useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// 资源类型定义
interface Resource {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  icon?: React.ReactNode;
  addedDate: string;
}

// 模拟最新资源数据（24个资源，分4页）
const latestResources: Resource[] = [
  // 第1页资源
  {
    id: '1',
    name: 'Vite 5.0',
    description: '极速前端构建工具，开箱即用',
    category: '前端开发',
    url: 'https://vitejs.dev',
    addedDate: '2024-01-10'
  },
  {
    id: '2',
    name: 'Shadcn/ui',
    description: '高质量 React 组件库，可定制',
    category: 'UI 组件',
    url: 'https://ui.shadcn.com',
    addedDate: '2024-01-09'
  },
  {
    id: '3',
    name: 'TypeScript 5.3',
    description: 'JavaScript 的超集，类型安全',
    category: '编程语言',
    url: 'https://www.typescriptlang.org',
    addedDate: '2024-01-08'
  },
  {
    id: '4',
    name: 'Tailwind CSS',
    description: '原子化 CSS 框架，快速开发',
    category: 'CSS 框架',
    url: 'https://tailwindcss.com',
    addedDate: '2024-01-07'
  },
  {
    id: '5',
    name: 'Next.js 14',
    description: 'React 全栈框架，Server Components',
    category: '前端框架',
    url: 'https://nextjs.org',
    addedDate: '2024-01-06'
  },
  {
    id: '6',
    name: 'Prisma ORM',
    description: '现代化数据库 ORM，类型安全',
    category: '后端开发',
    url: 'https://www.prisma.io',
    addedDate: '2024-01-05'
  },
  // 第2页资源
  {
    id: '7',
    name: 'React Query',
    description: '强大的数据同步库，状态管理',
    category: '前端开发',
    url: 'https://tanstack.com/query/latest',
    addedDate: '2024-01-04'
  },
  {
    id: '8',
    name: 'Zustand',
    description: '轻量级状态管理库',
    category: '前端开发',
    url: 'https://zustand-demo.pmnd.rs',
    addedDate: '2024-01-03'
  },
  {
    id: '9',
    name: 'Supabase',
    description: '开源 Firebase 替代方案',
    category: '后端开发',
    url: 'https://supabase.com',
    addedDate: '2024-01-02'
  },
  {
    id: '10',
    name: 'Bun',
    description: '极速 JavaScript 运行时',
    category: '编程语言',
    url: 'https://bun.sh',
    addedDate: '2024-01-01'
  },
  {
    id: '11',
    name: 'Biome',
    description: '极速代码格式化和检查工具',
    category: '开发工具',
    url: 'https://biomejs.dev',
    addedDate: '2023-12-31'
  },
  {
    id: '12',
    name: 'TurboPack',
    description: 'Webpack 的新一代打包工具',
    category: '前端开发',
    url: 'https://turbo.build/pack',
    addedDate: '2023-12-30'
  },
  // 第3页资源
  {
    id: '13',
    name: 'DaisyUI',
    description: '基于 Tailwind 的组件库',
    category: 'UI 组件',
    url: 'https://daisyui.com',
    addedDate: '2023-12-29'
  },
  {
    id: '14',
    name: 'Astro',
    description: '现代静态网站生成器',
    category: '前端框架',
    url: 'https://astro.build',
    addedDate: '2023-12-28'
  },
  {
    id: '15',
    name: 'tRPC',
    description: '类型安全的 API 层',
    category: '后端开发',
    url: 'https://trpc.io',
    addedDate: '2023-12-27'
  },
  {
    id: '16',
    name: 'Hono',
    description: '极速轻量级 Web 框架',
    category: '后端开发',
    url: 'https://hono.dev',
    addedDate: '2023-12-26'
  },
  {
    id: '17',
    name: 'Deno 2.0',
    description: '安全的 JavaScript 运行时',
    category: '编程语言',
    url: 'https://deno.com',
    addedDate: '2023-12-25'
  },
  {
    id: '18',
    name: 'Drizzle ORM',
    description: '类型安全的 ORM，类似 SQL',
    category: '后端开发',
    url: 'https://orm.drizzle.team',
    addedDate: '2023-12-24'
  },
  // 第4页资源
  {
    id: '19',
    name: 'HTMX',
    description: '无需框架的交互式 Web',
    category: '前端开发',
    url: 'https://htmx.org',
    addedDate: '2023-12-23'
  },
  {
    id: '20',
    name: 'Alpine.js',
    description: '轻量级 JavaScript 框架',
    category: '前端框架',
    url: 'https://alpinejs.dev',
    addedDate: '2023-12-22'
  },
  {
    id: '21',
    name: 'PartyKit',
    description: '实时协作服务器平台',
    category: '后端开发',
    url: 'https://partykit.io',
    addedDate: '2023-12-21'
  },
  {
    id: '22',
    name: 'OpenTelemetry',
    description: '可观测性工具链标准',
    category: '开发工具',
    url: 'https://opentelemetry.io',
    addedDate: '2023-12-20'
  },
  {
    id: '23',
    name: 'LangChain.js',
    description: '构建 LLM 应用的框架',
    category: 'AI 工具',
    url: 'https://js.langchain.com',
    addedDate: '2023-12-19'
  },
  {
    id: '24',
    name: 'Vercel AI SDK',
    description: '构建 AI 应用的工具包',
    category: 'AI 工具',
    url: 'https://sdk.vercel.ai',
    addedDate: '2023-12-18'
  }
];

// 每页显示数量
const ITEMS_PER_PAGE = 6;

const LatestResources: React.FC = () => {
  const [containerRef, containerVisible] = useScrollAnimation({ threshold: 0.1 });
  const sectionRef = useRef<HTMLDivElement>(null); // 资源区域引用

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);

  // 计算总页数
  const totalPages = Math.ceil(latestResources.length / ITEMS_PER_PAGE);

  // 计算当前页的数据
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentResources = latestResources.slice(startIndex, endIndex);

  // 翻页函数 - 极简响应
  const goToPage = (page: number) => {
    // 如果点击的是当前页，不做任何操作
    if (page === currentPage) return;

    // 立即切换页面
    setCurrentPage(page);

    // 滚动到资源区域顶部
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 50);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  // 获取分类对应的颜色
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      '前端开发': 'bg-blue-100 text-blue-700',
      'UI 组件': 'bg-purple-100 text-purple-700',
      '编程语言': 'bg-green-100 text-green-700',
      'CSS 框架': 'bg-pink-100 text-pink-700',
      '前端框架': 'bg-indigo-100 text-indigo-700',
      '后端开发': 'bg-orange-100 text-orange-700',
      '开发工具': 'bg-teal-100 text-teal-700',
      'AI 工具': 'bg-rose-100 text-rose-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-6 bg-apple-light">
      <div
        ref={containerRef}
        className={`max-w-[980px] mx-auto fade-in-section ${containerVisible ? 'is-visible' : ''}`}
      >
        {/* 标题区域 - 苹果风格居中 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-apple-dark mb-6">
            最新资源
          </h2>
          <p className="text-xl md:text-2xl text-apple-gray leading-relaxed font-normal">
            精心收集的优质编程资源，持续更新中
          </p>
          <p className="text-sm text-apple-gray mt-2">
            共 {latestResources.length} 个资源 · 第 {currentPage} / {totalPages} 页
          </p>
        </div>

        {/* 资源卡片网格 - 苹果风格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentResources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-card bg-white p-8 hover:shadow-md transition-shadow duration-300 group"
            >
              {/* 分类标签 */}
              <div className="mb-4">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(resource.category)}`}
                >
                  {resource.category}
                </span>
              </div>

              {/* 资源名称 */}
              <h3 className="text-xl font-semibold text-apple-dark mb-3 group-hover:text-apple-blue transition-colors">
                {resource.name}
              </h3>

              {/* 资源描述 */}
              <p className="text-apple-gray text-sm leading-relaxed mb-4">
                {resource.description}
              </p>

              {/* 添加时间和链接提示 */}
              <div className="flex items-center justify-between text-xs text-apple-gray">
                <span>添加于 {resource.addedDate}</span>
                <span>
                  访问 →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* 分页控件 - 苹果风格 */}
        <div className="flex items-center justify-center gap-2">
          {/* 上一页按钮 */}
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              currentPage === 1
                ? 'text-apple-gray cursor-not-allowed'
                : 'text-apple-dark hover:bg-apple-light hover:scale-[1.05] active:scale-[0.95]'
            }`}
          >
            ← 上一页
          </button>

          {/* 页码按钮 */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-300 ${
                currentPage === page
                  ? 'bg-apple-blue text-white shadow-md scale-[1.05]'
                  : 'text-apple-dark hover:bg-apple-light hover:scale-[1.05] active:scale-[0.95]'
              }`}
            >
              {page}
            </button>
          ))}

          {/* 下一页按钮 */}
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              currentPage === totalPages
                ? 'text-apple-gray cursor-not-allowed'
                : 'text-apple-dark hover:bg-apple-light hover:scale-[1.05] active:scale-[0.95]'
            }`}
          >
            下一页 →
          </button>
        </div>
      </div>
    </section>
  );
};

export default LatestResources;
