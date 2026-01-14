## 阶段 1: 项目初始化

### 1.1 创建 Next.js 项目
- [ ] 1.1.1 在当前目录创建 Next.js 15 项目
- [ ] 1.1.2 配置 TypeScript 严格模式
- [ ] 1.1.3 配置 Tailwind CSS
- [ ] 1.1.4 更新 package.json 脚本

### 1.2 安装依赖
- [ ] 1.2.1 安装 shadcn/ui
- [ ] 1.2.2 安装 Prisma
- [ ] 1.2.3 安装 TanStack Query
- [ ] 1.2.4 安装 Zod（数据验证）
- [ ] 1.2.5 安装额外 UI 组件（卡片、按钮、表单等）

### 1.3 配置文件
- [ ] 1.3.1 创建 `.env.local` 模板
- [ ] 1.3.2 配置 `components.json`（shadcn/ui）
- [ ] 1.3.3 配置 `next.config.js`
- [ ] 1.3.4 配置 `tsconfig.json`

## 阶段 2: 数据层

### 2.1 Prisma 配置
- [ ] 2.1.1 初始化 Prisma（`prisma init`）
- [ ] 2.1.2 编写 `schema.prisma`
- [ ] 2.1.3 创建数据库连接

### 2.2 数据模型
- [ ] 2.2.1 定义 Resource 模型
- [ ] 2.2.2 定义 Category 枚举
- [ ] 2.2.3 添加时间戳字段
- [ ] 2.2.4 运行 `prisma migrate dev`

### 2.3 初始数据
- [ ] 2.3.1 编写 `seed.ts`
- [ ] 2.3.2 添加 MCP 服务器示例数据（10+）
- [ ] 2.3.3 添加 Skills 示例数据（10+）
- [ ] 2.3.4 添加技术栈示例数据（10+）
- [ ] 2.3.5 运行 `prisma db seed`

## 阶段 3: API 路由

### 3.1 资源列表 API
- [ ] 3.1.1 创建 `app/api/resources/route.ts`（GET/POST）
- [ ] 3.1.2 实现 GET 端点（支持分页、搜索、筛选）
- [ ] 3.1.3 实现 POST 端点（创建资源）
- [ ] 3.1.4 添加 Zod 验证

### 3.2 单个资源 API
- [ ] 3.2.1 创建 `app/api/resources/[id]/route.ts`（GET/PATCH/DELETE）
- [ ] 3.2.2 实现 GET 端点
- [ ] 3.2.3 实现 PATCH 端点
- [ ] 3.2.4 实现 DELETE 端点

### 3.3 错误处理
- [ ] 3.3.1 统一错误响应格式
- [ ] 3.3.2 添加 404 处理
- [ ] 3.3.3 添加验证错误处理

## 阶段 4: 前台页面

### 4.1 资源展示页面
- [ ] 4.1.1 创建 `app/resources/page.tsx`（Server Component）
- [ ] 4.1.2 实现资源卡片展示
- [ ] 4.1.3 实现分类切换
- [ ] 4.1.4 添加 SEO metadata

### 4.2 搜索和筛选组件
- [ ] 4.2.1 创建 `SearchBox` 组件（Client Component）
- [ ] 4.2.2 创建 `CategoryFilter` 组件（Client Component）
- [ ] 4.2.3 创建 `TagFilter` 组件（Client Component）
- [ ] 4.2.4 集成 TanStack Query 管理状态

### 4.3 响应式布局
- [ ] 4.3.1 实现桌面网格布局（3-4列）
- [ ] 4.3.2 实现平板布局（2列）
- [ ] 4.3.3 实现移动端布局（1列）

## 阶段 5: 后台管理

### 5.1 后台布局
- [ ] 5.1.1 创建 `app/(admin)/layout.tsx`
- [ ] 5.1.2 添加后台导航
- [ ] 5.1.3 添加后台样式

### 5.2 资源管理页面
- [ ] 5.2.1 创建 `app/(admin)/resources/page.tsx`
- [ ] 5.2.2 实现资源列表（表格/卡片）
- [ ] 5.2.3 实现删除功能
- [ ] 5.2.4 添加确认对话框

### 5.3 资源编辑表单
- [ ] 5.3.1 创建 `app/(admin)/resources/new/page.tsx`
- [ ] 5.3.2 创建表单组件
- [ ] 5.3.3 实现表单验证
- [ ] 5.3.4 实现 Server Action 提交

### 5.4 资源更新表单
- [ ] 5.4.1 创建 `app/(admin)/resources/[id]/edit/page.tsx`
- [ ] 5.4.2 实现数据预填充
- [ ] 5.4.3 实现更新逻辑
- [ ] 5.4.4 实现取消功能

## 阶段 6: 部署准备

### 6.1 Vercel 配置
- [ ] 6.1.1 创建 `vercel.json`
- [ ] 6.1.2 配置环境变量
- [ ] 6.1.3 连接 GitHub 仓库

### 6.2 数据库配置
- [ ] 6.2.1 在 Vercel 创建 PostgreSQL 数据库
- [ ] 6.2.2 更新 `.env.production`
- [ ] 6.2.3 运行生产环境迁移

### 6.3 最终检查
- [ ] 6.3.1 测试所有页面功能
- [ ] 6.3.2 测试 API 端点
- [ ] 6.3.3 检查 SEO metadata
- [ ] 6.3.4 检查响应式布局
- [ ] 6.3.5 运行 Lighthouse 性能测试

## 清理工作

### C.1 清理旧代码
- [ ] C.1.1 删除旧 Vite 配置文件
- [ ] C.1.2 删除 `index.html`
- [ ] C.1.3 清理不需要的依赖

### C.2 文档更新
- [ ] C.2.1 更新 README.md
- [ ] C.2.2 添加部署文档
- [ ] C.2.3 添加开发文档

**总计任务**: 约 70+ 项
**预估时间**: 8-10 天
