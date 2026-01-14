# Change: 迁移到 Next.js 全栈架构

## Why

当前项目使用 Vite + React SPA 架构，无法满足以下需求：
1. 缺少服务端渲染（SSR）影响 SEO 和首屏性能
2. 缺少内置路由系统
3. 缺少 API 路由支持后台管理功能
4. 需要手动配置部署和环境管理

Next.js 提供了完整的全栈解决方案，可以更好地支持 AI 资源整合中心的长期发展。

## What Changes

- **BREAKING**: 从 Vite + React SPA 迁移到 Next.js 15 App Router
- 添加 shadcn/ui 组件库
- 添加 Prisma + SQLite（开发）/ PostgreSQL（生产）
- 添加后台管理 API 路由
- 重构现有组件为 Server Components
- 添加 TanStack Query 进行数据管理
- 配置 Vercel 部署

## Impact

- **破坏性变更**: 需要重写大部分现有代码
- **新增功能**: API 路由、数据库、后台管理
- **技术栈升级**:
  - 移除: Vite, React Router
  - 保留: React, TypeScript, Tailwind CSS
  - 新增: Next.js, Prisma, shadcn/ui, TanStack Query
- **主要文件变更**:
  - `app/` - 新的 Next.js App Router 结构
  - `components/` - 迁移并升级为 Server Components
  - `lib/` - 保留并扩展工具函数
  - `prisma/` - 新增数据库 Schema
  - `public/` - 静态资源目录
