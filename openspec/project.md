# Project Context

## Purpose
**TechCorp 官网首页** - 现代简约风格的科技公司官网展示项目

本项目旨在打造一个符合 SaaS 行业最佳实践的官网首页，采用苹果风格的 Flat Design + Glassmorphism 设计理念，提供专业的品牌形象展示和用户体验。

**核心目标：**
- 建立专业的品牌形象
- 清晰展示产品特性和优势
- 引导用户进行注册试用（CTA 转化）
- 提供流畅的响应式体验

## Tech Stack

### 核心框架
- **React 19.2** - UI 框架（使用最新版本）
- **TypeScript 5.2** - 类型安全的开发语言
- **Vite 5.0** - 极速构建工具

### 样式方案
- **Tailwind CSS 3.4** - 原子化 CSS 框架
- **PostCSS + Autoprefixer** - CSS 后处理
- **Google Fonts (Inter)** - 字体方案

### 开发工具
- **ESLint** - 代码检查（TypeScript + React 规则）
- **TypeScript Compiler** - 类型检查和编译

### 设计系统
- **配色方案**：苹果风格（黑白为主色 + 蓝色为强调色）
- **字体系统**：Inter（类似苹果 San Francisco）
- **响应式断点**：xs(480px) / sm(640px) / md(768px) / lg(1024px) / xl(1280px) / 2xl(1536px)

## Project Conventions

### Code Style

**命名规范：**
- 组件文件：PascalCase（如 `Hero.tsx`、`Navbar.tsx`）
- 工具函数：camelCase（如 `getTransitionDelay`）
- 自定义 Hook：`use` 前缀 + camelCase（如 `useScrollAnimation`）
- 类型接口：PascalCase（如 `ProductFeature`、`NavLink`）
- 常量：UPPER_SNAKE_CASE

**文件组织：**
```
src/
├── components/       # 可复用组件
│   ├── ui/          # 基础 UI 组件（无业务逻辑）
│   └── icons/       # 图标组件
├── pages/           # 页面组件
├── hooks/           # 自定义 Hooks
├── utils/           # 工具函数
└── types/           # TypeScript 类型定义
```

**代码格式规则：**
- 使用 2 空格缩进
- 单引号优先
- 每行最大 100 字符
- 复杂逻辑必须添加中文注释

### Architecture Patterns

**组件设计原则：**
1. **关注点分离**：UI 组件（`components/ui/`）与业务组件分离
2. **单一职责**：每个组件只负责一个功能
3. **类型驱动**：优先在 `types/index.ts` 定义接口，组件引用
4. **自定义 Hook**：可复用逻辑抽取为 Hook（如动画、表单验证）

**动画实现模式：**
- 使用 `IntersectionObserver` API 实现滚动触发动画
- 通过自定义 Hook (`useScrollAnimation`) 封装动画逻辑
- CSS 类名控制动画状态（`is-visible`）

**样式架构：**
- Tailwind 原子类用于布局和常见样式
- 自定义 CSS 类（`@layer utilities`）用于复杂动画和特殊效果
- 组件级样式通过 Tailwind 类组合实现

### Testing Strategy

**当前状态：** 项目暂未配置测试框架

**建议测试方案：**
- **单元测试**：Vitest（与 Vite 原生集成）
- **组件测试**：React Testing Library
- **E2E 测试**：Playwright

**测试覆盖目标：**
- 工具函数 100% 覆盖
- 关键组件核心逻辑覆盖
- 用户交互流程（表单提交、导航）

### Git Workflow

**分支策略：**
- `master` - 主分支（生产环境代码）
- `develop` - 开发分支（可选）
- `feature/*` - 功能分支

**提交规范：**
基于 Conventional Commits：
- `feat:` - 新功能
- `fix:` - Bug 修复
- `style:` - 样式调整
- `refactor:` - 重构
- `docs:` - 文档更新
- `chore:` - 构建/配置更改

**提交信息格式：**
```
<type>(<scope>): <subject>

<body>

<footer>
```

示例：
```
feat(components): 添加产品展示组件

实现左右交替布局的产品功能展示区，包括：
- 功能亮点列表
- 数据统计展示
- 响应式布局适配

Co-Authored-By: Claude <noreply@anthropic.com>
```

## Domain Context

**行业：** SaaS / 科技公司官网

**目标用户：**
- 企业决策者（B2B）
- 产品经理/开发者
- 潜在客户

**核心页面结构：**
1. **Navbar** - 顶部固定导航，包含 Logo、菜单链接、CTA 按钮
2. **Hero** - 首屏展示区域，主标题 + 双 CTA + 产品预览
3. **Features** - 4 个核心特性卡片展示
4. **ProductShowcase** - 详细功能介绍，左右交替布局
5. **LatestResources** - 最新资源/博客文章列表
6. **CTASection** - 底部行动号召区域
7. **Footer** - 页脚链接和社交媒体

**设计关键词：**
- 现代简约（Modern Minimalist）
- 苹果风格（Apple-style）
- 玻璃态效果（Glassmorphism）
- 微交互动画（Micro-interactions）

## Important Constraints

**技术约束：**
- 必须支持现代浏览器（Chrome、Firefox、Safari、Edge 最新版）
- TypeScript 严格模式启用（`strict: true`）
- 构建产物需包含 sourcemap

**设计约束：**
- 遵循苹果设计语言（黑/白/蓝配色）
- 动画过渡时间 150-300ms
- Hover 效果不使用 scale（使用颜色/透明度变化）
- 玻璃态效果透明度不低于 `bg-white/80`

**性能约束：**
- 首屏加载时间 < 2s
- Lighthouse 性能评分 > 90
- 图片需要优化（未实现，待添加）

**无障碍访问：**
- 所有图片必须有 alt 文本
- 颜色对比度 ≥ 4.5:1
- 焦点状态必须可见
- 语义化 HTML 结构

## External Dependencies

### 开发依赖
- `@vitejs/plugin-react` - Vite 的 React 插件
- `autoprefixer` - CSS 自动添加浏览器前缀
- `postcss` - CSS 转换工具
- `tailwindcss` - 原子化 CSS 框架
- `typescript` - TypeScript 编译器
- `vite` - 构建工具

### 运行时依赖
- `react` - React 核心库
- `react-dom` - React DOM 渲染器

### 外部服务
- **Google Fonts** - Inter 字体加载
  - URL: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap`

### 待集成服务
- 邮件订阅服务（NewsletterForm 组件待对接）
- 用户分析/埋点系统
- SEO 优化（Meta 标签、结构化数据）

---

**文档版本：** 1.0
**最后更新：** 2026-01-15
**维护者：** 项目团队
