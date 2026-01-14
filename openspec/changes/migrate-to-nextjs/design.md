# Design: Next.js 迁移技术设计

## Context

当前项目基于 Vite + React SPA，需要迁移到 Next.js 全栈架构以支持：
- 服务端渲染（SEO 优化）
- 后台管理 API
- 数据库持久化
- 更好的部署体验

## Goals / Non-Goals

### Goals
- ✅ 迁移到 Next.js 15 App Router
- ✅ 保持现有功能完整性
- ✅ 添加后台管理 API
- ✅ 集成数据库持久化
- ✅ 保持 TypeScript 类型安全
- ✅ 保持 Tailwind CSS 样式

### Non-Goals
- ❌ 不迁移用户系统（暂不需要）
- ❌ 不添加认证功能
- ❌ 不改变现有 UI 设计

## Decisions

### 1. 框架选择: Next.js 15 App Router

**决策**: 使用 Next.js 15 App Router（非 Pages Router）

**理由**:
- Server Components 默认启用，性能更好
- 内置布局系统（Layouts）
- 更好的 Streaming 和 Suspense 支持
- Server Actions 简化表单处理

**替代方案**:
- Pages Router: 较老，缺少 Server Components
- Remix: 学习成本更高，生态不如 Next.js

### 2. 数据库: Prisma + SQLite/PostgreSQL

**决策**: Prisma ORM + SQLite（开发）/ PostgreSQL（生产）

**理由**:
- Prisma: 类型安全的 ORM，与 TypeScript 完美集成
- SQLite: 零配置，适合本地开发
- PostgreSQL: 生产级数据库，Vercel 免费支持

**数据模型**:
```prisma
model Resource {
  id          String   @id @default(cuid())
  name        String
  description String
  category    Category
  url         String
  tags        String[]
  icon        String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum Category {
  MCP_SERVER
  SKILL
  TECH_STACK
}
```

### 3. UI 组件库: shadcn/ui

**决策**: 使用 shadcn/ui 而非 Material-UI 或 Ant Design

**理由**:
- 基于 Radix UI，完全可访问
- 代码复制到项目，完全可控
- 原生 Tailwind CSS，无运行时开销
- 与 Next.js Server Components 兼容

### 4. 数据管理: TanStack Query (React Query)

**决策**: 使用 TanStack Query 管理服务端状态

**理由**:
- 自动缓存和重新验证
- 乐观更新支持
- 与 Next.js API Routes 完美集成
- Server Components 降级为 Client Components 时仍可用

### 5. 部署: Vercel

**决策**: 部署到 Vercel

**理由**:
- Next.js 原生支持，零配置
- 免费 PostgreSQL 数据库
- 自动 HTTPS 和 CDN
- 预览部署（Preview Deployments）

## 新项目结构

```
├── app/                    # Next.js App Router
│   ├── (admin)/           # 后台管理路由组
│   │   ├── resources/
│   │   │   ├── page.tsx   # 资源管理页面
│   │   │   └── [id]/
│   │   │       └── page.tsx  # 编辑资源
│   │   └── layout.tsx     # 后台布局
│   ├── api/               # API 路由
│   │   └── resources/
│   │       ├── route.ts   # GET/POST 资源列表
│   │       └── [id]/
│   │           └── route.ts # GET/PATCH/DELETE 单个资源
│   ├── resources/         # 前台资源页面
│   │   └── page.tsx
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/            # React 组件
│   ├── ui/                # shadcn/ui 组件
│   ├── resources/         # 资源相关组件
│   └── providers/         # Context Provider
├── lib/                   # 工具函数
│   ├── prisma.ts          # Prisma 客户端
│   ├── resources.ts       # 资源数据操作
│   └── utils.ts           # 通用工具
├── prisma/
│   ├── schema.prisma      # 数据库 Schema
│   └── seed.ts            # 初始数据
├── public/                # 静态资源
└── types/                 # TypeScript 类型
```

## Risks / Trade-offs

### 风险

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 迁移工作量较大 | 延期上线 | 分阶段迁移，优先核心功能 |
| Server Components 学习曲线 | 开发效率 | 提供文档和示例 |
| 数据库迁移成本 | 数据丢失 | 使用 seed.ts 备份初始数据 |

### 权衡

- **性能 vs 开发复杂度**: Server Components 提升性能，但需要区分 Server/Client 组件
- **类型安全 vs 灵活性**: Prisma 提供强类型，但 Schema 变更需要迁移
- **部署便利 vs 成本**: Vercel 免费额度有限，但可以自托管

## Migration Plan

### 阶段 1: 初始化 Next.js 项目（1天）
1. 创建新的 Next.js 项目
2. 配置 TypeScript 和 Tailwind CSS
3. 安装 shadcn/ui
4. 配置 Prisma

### 阶段 2: 数据层迁移（1天）
1. 创建 Prisma Schema
2. 编写 seed.ts 初始化数据
3. 运行数据库迁移

### 阶段 3: API 开发（2天）
1. 实现 `/api/resources` CRUD 接口
2. 添加搜索和筛选接口
3. 添加验证和错误处理

### 阶段 4: 前台页面迁移（2天）
1. 迁移资源展示页面为 Server Components
2. 迁移搜索/筛选组件为 Client Components
3. 集成 TanStack Query

### 阶段 5: 后台管理（2天）
1. 创建资源列表页面
2. 创建资源编辑表单
3. 实现 CRUD 操作

### 阶段 6: 部署配置（0.5天）
1. 配置 Vercel 部署
2. 配置环境变量
3. 配置 PostgreSQL 数据库

**总计**: 约 8.5 天

### 回滚计划

如果迁移失败，可以：
1. 保留原有 Vite 项目在 `vite-backup` 分支
2. Git 随时可以回退到迁移前的提交
3. 数据库使用 seed.ts 可重新初始化

## Open Questions

1. **是否需要数据验证库**（如 Zod）?
   - 建议：使用 Zod 进行 API 请求验证

2. **是否需要全文搜索**?
   - 建议：初期使用数据库 LIKE 查询，后续可升级至 Elasticsearch

3. **是否需要图片上传功能**?
   - 建议：使用 Vercel Blob 或 Cloudinary

4. **是否需要版本控制**?
   - 建议：Prisma 默认支持，添加 `updated_at` 字段即可
