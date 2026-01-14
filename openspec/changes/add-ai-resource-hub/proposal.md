# Change: AI资源整合中心

## Why

开发者在日常工作中需要查找各种AI相关资源（MCP服务器、Skills、技术栈文档等），但这些资源分散在各个地方，没有统一的入口。创建一个集中管理的资源整合平台可以大幅提升开发效率。

## What Changes

- 创建资源展示系统，支持分类浏览MCP服务器、Skills、技术栈
- 实现资源搜索和筛选功能
- 每个资源卡片提供一键直达链接
- 支持资源的添加、编辑和管理
- 响应式设计，支持桌面和移动端访问

## Impact

- **新增功能**: 完整的资源管理和展示系统
- **技术栈**: Next.js + React + TypeScript + Tailwind CSS
- **主要文件**:
  - `app/resources/` - 资源展示页面
  - `components/resources/` - 资源相关组件
  - `lib/resources.ts` - 资源数据管理
