## ADDED Requirements

### Requirement: 服务端渲染

系统SHALL使用 Next.js App Router 实现服务端渲染。

#### Scenario: 页面服务端渲染
- **WHEN** 用户访问任何页面
- **THEN** 页面在服务端渲染后返回 HTML
- **AND** 页面支持渐进增强

#### Scenario: SEO 优化
- **WHEN** 搜索引擎爬取页面
- **THEN** 返回完整的 HTML 内容（包含 metadata）

### Requirement: API 路由

系统SHALL提供 RESTful API 用于资源管理。

#### Scenario: 获取资源列表
- **WHEN** 客户端请求 GET /api/resources
- **THEN** 返回分页的资源列表
- **AND** 支持搜索和筛选参数

#### Scenario: 创建资源
- **WHEN** 管理员请求 POST /api/resources
- **THEN** 创建新资源并返回
- **AND** 返回 201 状态码

#### Scenario: 更新资源
- **WHEN** 管理员请求 PATCH /api/resources/[id]
- **THEN** 更新资源并返回
- **AND** 返回 200 状态码

#### Scenario: 删除资源
- **WHEN** 管理员请求 DELETE /api/resources/[id]
- **THEN** 删除资源
- **AND** 返回 204 状态码

### Requirement: 数据持久化

系统SHALL使用数据库存储资源数据。

#### Scenario: 数据库连接
- **WHEN** 应用启动
- **THEN** 自动连接到数据库

#### Scenario: 数据迁移
- **WHEN** Schema 发生变化
- **THEN** 运行 Prisma 迁移更新数据库结构

#### Scenario: 开发环境数据重置
- **WHEN** 开发者运行 seed 脚本
- **THEN** 数据库重置为初始数据

### Requirement: 后台管理界面

系统SHALL提供后台管理页面用于资源 CRUD 操作。

#### Scenario: 访问资源列表
- **WHEN** 管理员访问 /admin/resources
- **THEN** 显示所有资源的表格/卡片视图

#### Scenario: 创建新资源
- **WHEN** 管理员填写表单并提交
- **THEN** 资源被创建并重定向到列表页

#### Scenario: 编辑资源
- **WHEN** 管理员点击编辑并修改表单
- **THEN** 资源被更新

#### Scenario: 删除资源
- **WHEN** 管理员确认删除
- **THEN** 资源被从数据库移除

### Requirement: 环境配置管理

系统SHALL通过环境变量管理配置。

#### Scenario: 开发环境
- **WHEN** 运行 npm run dev
- **THEN** 使用 .env.local 配置
- **AND** 连接 SQLite 数据库

#### Scenario: 生产环境
- **WHEN** 部署到 Vercel
- **THEN** 使用生产环境变量
- **AND** 连接 PostgreSQL 数据库

## MODIFIED Requirements

### Requirement: 项目构建系统

项目构建系统SHALL从 Vite 迁移到 Next.js。

#### Scenario: 开发模式
- **WHEN** 运行 npm run dev
- **THEN** 启动 Next.js 开发服务器
- **AND** 支持热重载和 Fast Refresh

#### Scenario: 生产构建
- **WHEN** 运行 npm run build
- **THEN** Next.js 生成优化的生产构建
- **AND** 生成静态和服务端渲染页面

#### Scenario: 生产预览
- **WHEN** 运行 npm run start
- **THEN** 启动 Next.js 生产服务器

### Requirement: 路由系统

路由系统SHALL从客户端路由迁移到 Next.js App Router。

#### Scenario: 文件系统路由
- **WHEN** 在 app/ 目录创建页面文件
- **THEN** 自动生成对应的路由

#### Scenario: 动态路由
- **WHEN** 创建 [id] 目录
- **THEN** 支持动态路径参数

#### Scenario: 路由组
- **WHEN** 创建 (admin) 目录
- **THEN** 组织路由而不影响 URL 路径

### Requirement: UI 组件

UI 组件SHALL迁移为 Server Components。

#### Scenario: 默认 Server Component
- **WHEN** 创建组件但不添加 'use client'
- **THEN** 组件在服务端渲染

#### Scenario: 需要交互的 Client Component
- **WHEN** 组件使用 useState 或 useEffect
- **THEN** 添加 'use client' 指令
- **AND** 组件在客户端渲染

### Requirement: 样式系统

样式系统SHALL保持使用 Tailwind CSS。

#### Scenario: 组件样式
- **WHEN** 编写组件
- **THEN** 使用 Tailwind 工具类

#### Scenario: shadcn/ui 组件
- **WHEN** 使用 shadcn/ui 组件
- **THEN** 组件使用 Tailwind 和 Radix UI

## REMOVED Requirements

### Requirement: Vite 构建配置

**Reason**: 迁移到 Next.js 后不再需要 Vite

**Migration**: 删除 vite.config.ts，使用 next.config.js

### Requirement: index.html 入口文件

**Reason**: Next.js 不需要 HTML 入口文件

**Migration**: 删除 index.html，使用 app/layout.tsx 作为根布局
