# HelloHub 知识图谱导出

**导出时间**: 2026年1月13日
**数据库位置**: `C:\Users\zwf-PC\.claude\memory-data\memory.db`
**统计数据**: 46个实体 | 15个关系 | 数百条观察记录

---

## 实体列表（46个）

### 1. Claude Code
- **类型**: 工具
- **观察记录**:
  - Anthropic官方CLI工具
  - 支持技能系统扩展
  - 基于GLM 4.7模型
  - 配置文件位于.claude/CLAUDE.md

### 2. MCP
- **类型**: 协议
- **观察记录**:
  - Model Context Protocol
  - 用于扩展LLM能力
  - 支持工具和资源
  - 知识图谱是MCP的一种应用

### 3. Memory MCP
- **类型**: 服务
- **观察记录**:
  - 基于知识图谱的持久化存储
  - 支持实体、关系、观察三元组
  - 可进行语义搜索
  - 适合记录项目经验和技术知识

### 4. Memory MCP 全局安装
- **类型**: 命令
- **观察记录**:
  - 安装命令：npm install -g @modelcontextprotocol/server-memory
  - 运行命令：mcp-server-memory
  - 自定义路径：mcp-server-memory --storage-path .
  - 备份时间：2026-01-12 03:27:35

### 5. Memory MCP 用户配置
- **类型**: 配置
- **观察记录**:
  - 用户选择 Memory MCP 作为唯一记忆系统
  - 配置时间：2026-01-12 03:48:53
  - 全局可用
  - 当前使用 memory.exe 可执行文件版本
  - 升级时间: 2026-01-13
  - 版本升级: 8.75.1 → 8.76.0
  - 升级方式: pip install --upgrade mcp-memory-service
  - v8.76.0 新功能: 官方 Lite 版本支持 (mcp-memory-service-lite), 90% 安装体积缩减 (7.7GB → 805MB), 生产级重构命令 /refactor-function-prod

### 6. Memory MCP 数据库路径
- **类型**: 路径
- **观察记录**:
  - 数据库位置：C:\Users\zwf-PC\.claude\memory-data
  - 环境变量：MEMORY_FILE_PATH=C:\Users\zwf-PC\.claude\memory-data\memory.db
  - 数据库初始化时间：2026-01-12 02:52:55

### 7. Memory MCP Skill v2.0
- **类型**: 文档
- **观察记录**:
  - 更新时间：2026-01-12 03:53:25
  - API变更：create_entities() → store_memory()
  - 数据模型：实体-关系-观察 → 内容-标签-元数据
  - 新增功能：语义搜索和质量评分系统

### 8. memory-backup-2026-01-12.md
- **类型**: 记录
- **观察记录**:
  - 备份文件路径：D:\Desktop\memory-backup-2026-01-12.md
  - 包含5条记忆记录
  - 涵盖安装、配置、版本更新等信息

### 9. 踩坑自动记录规则
- **类型**: 规则
- **观察记录**:
  - 启用时间：2026-01-12
  - 触发场景：报错、bug、调试、异常、解决技术问题
  - 自动行为：识别→整理→记录到知识图谱
  - 记录格式：问题描述→原因分析→解决方案→验证方法
  - 自动标签：#踩坑 #解决方案 #技术问题
  - 用户确认：已启用

### 10. 大模型规则遵守失效案例
- **类型**: 教训
- **观察记录**:
  - 时间：2026-01-12
  - 问题：刚启用的规则，下一秒就没遵守
  - 场景：启用踩坑自动记录→紧接着违反检索规则
  - 根本原因：短期记忆未持久化到上下文
  - 教训：规则写在配置文件不如写入知识图谱
  - 解决方案：启用规则后立即写入记忆+每次强制检索
  - 标签：#AI #踩坑 #规则 #知识图谱
  - 回答任何关于配置/状态的问题前，必须先检索记忆
  - 错误案例：用户问'有没有自动记忆'，我直接回答'没有'，实际知识图谱中有'踩坑自动记录规则'实体显示已启用
  - 教训：训练数据是静态的，用户配置是动态的。必须检索记忆才能了解用户的真实配置状态
  - 强制规则：检索记忆是第一步，不是可选操作
  - 优化时间：2026-01-12
  - 问题：搜索记忆执行力不够强，搜索关键词选择不当
  - 错误案例：搜索'MCP 配置文件 路径'失败，实体名为'MCP配置文件'（无空格）
  - 优化规则1：搜索策略 - (1)先用1-2个核心关键词 (2)如失败则用变体（去空格/换顺序） (3)仍失败则读取完整图谱
  - 优化规则2：扩大触发范围 - 所有问题先搜索记忆，不仅是配置/状态问题
  - 优化规则3：关键词提取 - 从用户输入提取名词短语，去除助词和标点
  - 优化规则4：搜索失败处理 - 如果搜索无结果，必须说明'搜索无结果'并继续处理，不能假装有结果
  - 标签：#AI #规则 #搜索 #记忆
  - 全局规则文件已更新：C:\Users\zwf-PC\.claude\CLAUDE.md
  - 版本升级：V7.2 → V7.3
  - 更新时间：2026-01-12
  - 更新内容：知识图谱搜索规则强化（3步递进搜索）
  - 规则文件路径：C:\Users\zwf-PC\.claude\CLAUDE.md
  - 下次对话会自动应用新规则
  - 标签：#规则 #更新 #CLAUDE.md

### 11. Claude Code CLI
- **类型**: 工具
- **观察记录**:
  - 命令行工具，配置文件位置：C:\Users\用户名\.claude.json
  - MCP 配置在 .claude.json 的 mcpServers 字段中
  - 不需要单独的 mcp_servers.json 文件
  - 与 Claude Desktop 的配置文件位置不同

### 12. Claude Desktop
- **类型**: 工具
- **观察记录**:
  - 桌面应用程序
  - 配置文件位置：%APPDATA%\Claude\claude_desktop_config.json
  - 与 CLI 的配置文件不同

### 13. MCP配置文件
- **类型**: 配置
- **观察记录**:
  - 用户只有 Claude Code CLI，没有 Desktop 版本
  - 配置文件路径：C:\Users\zwf-PC\.claude.json
  - MCP 配置在 mcpServers 字段（第79-204行）
  - 更新时间：2026-01-12

### 14. Claude Code MCP配置
- **类型**: 配置文档
- **观察记录**:
  - 全局配置文件位置: ~/.claude.json
  - Windows路径: C:\Users\用户名\.claude.json
  - 配置在 mcpServers 节点下
  - 项目级配置: .mcp.json (项目根目录)

### 15. 桌面路径
- **类型**: 系统配置
- **观察记录**:
  - 用户默认桌面路径：D:\Desktop
  - 更新时间：2026-01-12

### 16. 知识图谱搜索强制执行配置
- **类型**: 系统配置
- **观察记录**:
  - 配置时间：2026-01-12
  - 版本：V7.4
  - 方案：方案1（Hooks）+ 方案3（思考检查点）
  - 文件：.claude/hooks.json
  - 文件：.claude/search-memory-first.js
  - 双重保险：系统级自动触发 + 认知级检查点
  - 检查点：4项强制验证
  - 目的：解决'规则遵守失效'问题
  - 标签：#配置 #规则 #记忆 #强制执行

### 17. Git Bash 命令兼容性问题
- **类型**: 踩坑记录
- **观察记录**:
  - 时间：2026-01-12
  - 问题：桌面出现 nul 文件，内容是错误日志
  - 原因：Git Bash 中使用 Windows 命令(dir /b)和环境变量(%USERPROFILE%)导致错误
  - 错误命令：dir "C:\Users\zwf-PC\.claude\skills" /b
  - 根本原因：Git Bash 不支持 Windows 的 dir 命令参数和 %VARIABLE% 环境变量语法
  - 重定向问题：nul 在 Git Bash 中被当作普通文件名，不是空设备
  - 解决方案：使用 ls 代替 dir，使用 $USERPROFILE 代替 %USERPROFILE%，使用 /dev/null 代替 nul
  - 正确命令：ls "C:\Users\zwf-PC\.claude\skills"
  - 清理方法：rm "D:\Desktop\nul"
  - 标签：#Git #Bash #Windows #踩坑 #命令兼容性
  - 验证时间：2026-01-12
  - 实际nul文件位置：C:\Users\zwf-PC\.claude\skills\nul（非桌面）
  - 文件内容：ROBOCOPY命令输出（Windows文件复制工具）
  - 创建时间：2026年1月11日17:23
  - 真正成因：robocopy命令使用了 > nul 重定向，在Git Bash中被当作文件名
  - 原始命令推测：robocopy source destination /MIR > nul 2>&1
  - 文件已删除：2026-01-12
  - 诊断结论：确认是Git Bash中 > nul 语法导致

### 18. CLAUDE.md 配置文件
- **类型**: 配置
- **观察记录**:
  - 路径：C:\Users\zwf-PC\.claude\CLAUDE.md
  - 当前版本：V7.5 Simplified
  - 最后更新：2026年1月12日
  - V7.5 新增：Bash 工具强制检查规则（3.0.1节）
  - 禁用命令：dir、%VAR%、> nul
  - 命令转换表已添加
  - 强制检查流程：4步验证
  - 标签：#配置 #规则 #Bash #Git #兼容性

### 19. CLAUDE.md V8.0 精简版
- **类型**: 配置
- **观察记录**:
  - 版本：V8.0 Minimal
  - 更新时间：2026-01-12
  - 精简程度：从 677 行减少到 67 行（压缩90%）
  - 保留核心规则：知识图谱检索、Bash兼容性、文件操作优先级、幻觉防范、编码规范、禁止操作
  - 删除内容：详细的示例代码、冗长的流程说明、重复的检查清单
  - 标签：#配置 #精简 #V8.0

### 20. 擅自修改配置文件教训
- **类型**: 教训
- **观察记录**:
  - 时间：2026-01-12
  - 问题：未经用户同意擅自精简全局配置文件
  - 错误行为：将 677 行压缩到 67 行（V7.5 → V8.0）
  - 用户反馈：要求撤回
  - 教训：不要擅自修改用户的配置文件
  - 正确流程：修改前必须 AskUserQuestion 确认
  - 标签：#教训 #配置 #撤回 #未经同意

### 21. Claude Code PreToolUse Hook Bash兼容性方案
- **类型**: 解决方案
- **观察记录**:
  - 问题：Git Bash不兼容Windows命令(dir、%VAR%、> nul)
  - 解决方案：使用Claude Code的PreToolUse Hook自动转换命令
  - 实现位置：C:\Users\zwf-PC\.claude\scripts\pre-bash-check.js
  - 配置文件：C:\Users\zwf-PC\.claude\hooks.json
  - 转换规则：dir->ls、%USERPROFILE%->$HOME、> nul->> /dev/null
  - 效果：在Bash工具执行前自动拦截并转换命令
  - 优势：无需修改全局配置，自动生效
  - 局限：需要Claude Code支持PreToolUse Hook功能
  - 完整路径1：C:\Users\zwf-PC\.claude\scripts\pre-bash-check.js
  - 完整路径2：C:\Users\zwf-PC\.claude\hooks.json
  - 创建时间：2026-01-12
  - 版本：hooks.json v2.0.0
  - pre-bash-check.js代码要点：使用正则表达式替换，处理JSON输入参数，仅对Bash工具生效，错误输出到stderr供Claude查看
  - hooks.json变更：从v1.0.0升级到v2.0.0，新增PreToolUse hook配置
  - 测试结果：dir->ls成功、>nul->>/dev/null成功、%USERPROFILE%->$HOME成功
  - 转换规则代码：\bdir\b -> ls、%USERPROFILE% -> $HOME、>\s*nul\b -> > /dev/null
  - 工作流程：解析输入JSON -> 检查toolName是否为Bash -> 应用转换规则 -> 输出修改后的JSON
  - stderr输出格式：[BASH-COMPAT] Command auto-converted for Git Bash:
  - 影响范围：仅Claude Code的Bash工具调用，不影响用户手动终端输入

### 22. ui-ux-pro-max搜索脚本编码问题
- **类型**: 技术问题
- **观察记录**:
  - 问题：Windows环境下search.py脚本退出码49
  - 根本原因：Windows console默认使用GBK编码，无法输出Unicode字符（如⚡）
  - 修复方案：在search.py开头添加UTF-8编码强制代码
  - 修复位置：C:\Users\zwf-PC\.claude\skills\ui-ux-pro-max\scripts\search.py
  - 修复代码：import sys, io 后添加 if sys.platform == 'win32': sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

### 23. context7 MCP Windows 配置问题
- **类型**: 踩坑记录
- **观察记录**:
  - Windows 上 context7 MCP 必须使用 cmd /c 包装器执行 npx
  - command 应该设置为 "cmd" 而不是 "npx"
  - args 应该包含 ["/c", "npx", "-y", "@upstash/context7-mcp", ...]
  - 其他基于 npx 的 MCP 服务器同样需要此配置

### 24. Playwright MCP Windows配置修复
- **类型**: 踩坑记录
- **观察记录**:
  - 时间：2026-01-13
  - 问题：playwright MCP 警告 'Windows requires cmd /c wrapper to execute npx'
  - 原因：配置中直接使用 npx 而非 cmd /c npx
  - 错误配置：command: npx, args: [-y, @playwright/mcp@latest]
  - 正确配置：command: cmd, args: [/c, npx, -y, @playwright/mcp@latest]
  - 位置：.claude.json 中的 projects.C:/Users/zwf-PC.mcpServers.playwright
  - 标签：#MCP #playwright #Windows #配置 #修复
  - 参考：其他MCP服务器(filesystem/tavily/zai等)都使用 cmd /c 模式

### 25. Playwright MCP 全局配置
- **类型**: 配置
- **观察记录**:
  - 配置文件：C:\Users\zwf-PC\.claude.json
  - 位置：mcpServers 节点（第 200-210 行）
  - 命令：npx -y @playwright/mcp@latest
  - 类型：stdio
  - 修改时间：2025-01-13
  - 状态：已从项目级改为全局

### 26. MCP 全局配置文件
- **类型**: 配置
- **观察记录**:
  - 文件路径：C:\Users\zwf-PC\.claude.json
  - 配置节点：mcpServers（第 79-210 行）
  - 全局 MCP 数量：12 个
  - 项目级配置节点：projects
  - 项目级配置可覆盖全局配置
  - 修改时间：2025-01-13

### 27. .claude.json
- **类型**: 文件
- **观察记录**:
  - 路径：C:\Users\zwf-PC\.claude.json
  - 用途：Claude Code 全局配置文件
  - 包含内容：mcpServers、projects、skillUsage 等
  - 全局 MCP 配置在 mcpServers 节点
  - 项目级 MCP 配置在 projects 节点

### 28. 插件与Skill区分规则
- **类型**: 规则
- **观察记录**:
  - 判断流程：先查插件 → 再查Skill
  - 插件位置：.claude/plugins/cache/
  - 插件后缀：@claude-plugins-official
  - Skill路径：.claude/plugins/ 下的 *.md 文件
  - Skill调用方式：/skill-name
  - 核心原则：插件优先，Skill补充

### 29. code-simplifier
- **类型**: 插件
- **观察记录**:
  - 类型：Claude Code 官方插件
  - 版本：1.0.0
  - 作用域：user（全局）
  - 安装时间：2026-01-11 17:23:46
  - 功能：代码重构和简化
  - 来源：claude-plugins-official
  - 正确调用方式：直接使用插件功能，非Skill

### 30. code-simplifier 类型混淆
- **类型**: 踩坑记录
- **观察记录**:
  - 问题：误将插件当作Skill
  - 原因：工具列表中显示为 code-simplifier:code-simplifier
  - 解决：优先查看 installed_plugins.json 确认类型
  - 教训：遇到功能名先判断是否为已安装插件
  - 记录时间：2025-01-13

### 31. 前端框架生态
- **类型**: 技术分类
- **观察记录**:
  - React 19 - 最新版本19.2.1，服务端组件(RSC)成为主流，适合企业级应用
  - Vue 3.5 - Vapor模式提升性能40%，学习曲线平缓，适合快速开发
  - Angular 17+ - 企业级框架，适合大型项目，TypeScript原生支持
  - Svelte 5 - 零运行时框架，打包体积小，性能优秀，增长趋势迅猛
  - Next.js 15 - React全栈框架，SSR/SSG支持，SEO友好，2026年首选
  - React 19 核心特性：Server Components（服务端组件）、use() Hook用于Promise解析、cache函数用于性能优化
  - React 19 已正式发布，包含所有 Canary 频道的 Server Components 功能
  - Vue 3 推荐<script setup>语法，响应式数据绑定+组件化架构
  - Svelte 5: 零运行时框架，性能最优

### 32. 后端框架生态
- **类型**: 技术分类
- **观察记录**:
  - Node.js 22 - 原生支持TypeScript，全栈开发首选，框架：Express/Fastify/Nest.js
  - Python - FastAPI/Flask/Django，适合AI集成和快速开发
  - Go - Gin框架，并发性能优秀，适合微服务和云原生
  - Java 17/21 - Spring Boot 3.x，企业级应用首选
  - Rust - Actix-Web，性能最强，但学习曲线陡峭
  - Next.js 16 最新版本 v16.1.1，支持 Server Actions（use server指令）
  - Next.js 新<Form>组件：渐进增强，无需API端点
  - Server Actions 可传递给 Client Components 作为 props
  - 使用 bind() 方法绑定额外参数到 Server Actions

### 33. 前端开发规范工具
- **类型**: 技术分类
- **观察记录**:
  - ESLint 9 - 代码质量检查，支持TypeScript和React/Vue
  - Prettier 3 - 代码格式化工具，与ESLint集成使用
  - TypeScript 5.7 - 类型检查，已成为前端开发标配
  - Stylelint - CSS/SCSS代码规范
  - Husky + lint-staged - Git Hooks提交前检查
  - ESLint 9.x 最新版本，Benchmark 88分
  - TypeScript ESLint: 专门支持 TypeScript 类型检查
  - ESLint Plugin React: React 特定规则
  - 推荐配置: ESLint + Prettier + Husky + lint-staged

### 34. 技术文档资源
- **类型**: 技术分类
- **观察记录**:
  - React官方文档 - https://react.dev - React 19官方文档
  - Vue官方文档 - https://cn.vuejs.org - 中文文档完善
  - Next.js文档 - https://nextjs.org/docs - 全栈框架文档
  - MDN Web Docs - https://developer.mozilla.org - Web技术权威文档
  - TypeScript手册 - https://www.typescriptlang.org/docs - TypeScript官方文档
  - React 官方文档: https://react.dev - Benchmark 74.5
  - Next.js 官方: https://vercel/next.js - Benchmark 87.9
  - TypeScript 官方: https://typescriptlang.org - Benchmark 91.3
  - Vite 官方文档: https://vitejs.dev - Benchmark 76.9
  - Vue 3 官方文档: https://vuejs.org - 中文文档完善
  - 后端框架文档: Express.js - https://expressjs.com - Node.js最流行框架
  - 后端框架文档: FastAPI - https://fastapi.tiangolo.com - Python现代异步框架
  - 后端框架文档: Spring Boot - https://spring.io/projects/spring-boot - Java企业级框架
  - 后端框架文档: Gin - https://gin-gonic.com/docs - Go高性能Web框架
  - 后端框架文档: Django - https://docs.djangoproject.com - Python全栈框架
  - 数据库文档: PostgreSQL - https://www.postgresql.org/docs - 开源关系型数据库
  - 数据库文档: MongoDB - https://www.mongodb.com/docs - NoSQL文档数据库
  - 数据库文档: Redis - https://redis.io/docs - 内存数据库/缓存
  - DevOps文档: Docker - https://docs.docker.com - 容器化技术
  - DevOps文档: Kubernetes - https://kubernetes.io/docs - 容器编排
  - 测试框架: Jest - https://jestjs.io - JavaScript测试框架
  - 测试框架: Vitest - https://vitest.dev - Vite原生测试框架
  - 测试框架: Playwright - https://playwright.dev - 端到端测试
  - CI/CD: GitHub Actions - https://docs.github.com/actions - GitHub自动化

### 35. 2026技术趋势
- **类型**: 技术分类
- **观察记录**:
  - 服务端组件(RSC) - Next.js引领，减少客户端JavaScript
  - 边缘计算 - Vercel/Cloudflare，全球部署
  - AI集成工具链 - Cursor/GitHub Copilot普及
  - TypeScript覆盖率95%+ - 已成前端开发标配
  - 性能优化 - TT1<200ms成为目标
  - Vite 插件系统: enforce('pre'/'post') 控制执行顺序
  - Vite 性能优化: vite-plugin-inspect 检查插件瓶颈
  - TypeScript 5.9: tsc --init 生成最小化配置
  - 严格模式配置: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes

### 36. 静态站点生成器 SSG
- **类型**: 技术分类
- **观察记录**:
  - Astro - 零JS默认、岛屿架构、多框架混用，适合内容网站（博客/文档/官网）
  - Hugo - Go语言构建、速度最快、纯静态网站
  - Eleventy - 基于模板、简单易用、适合博客
  - Next.js (SSG模式) - 可静态导出、React生态
  - Nuxt.js (SSG模式) - 可静态导出、Vue生态
  - Gatsby - GraphQL、React、适合复杂内容站点
  - Docusaurus - Facebook出品、适合文档站
  - 使用场景: 博客、文档站、官网、内容密集型应用
  - 优势: SEO友好、性能优秀、部署简单(CDN托管)
  - 对比全栈框架: 无服务端逻辑、生成静态HTML文件

### 37. Claude更新命令
- **类型**: 命令
- **观察记录**:
  - 更新Claude Code CLI的命令: npm update -g @anthropic-ai/claude-code
  - 触发关键词: '更新claude'、'claude update'
  - 更新后npm可能提示token过期，不影响更新结果
  - 如需发布包或访问私有包需重新登录: npm login

### 38. 新兴前端框架 2026
- **类型**: 前端框架
- **观察记录**:
  - Svelte 5 - 编译时框架，满意度90%+，零运行时开销，包体积更小，SvelteKit作为全栈框架
  - Solid JS - 细粒度响应式系统，性能接近原生JS，适合性能敏感应用
  - Qwik - 可恢复框架，零JS加载时延，Resumable架构，按需加载交互
  - Remix - React全栈框架，嵌套路由、表单处理、渐进增强，Vercel收购后快速发展
  - Preact - React 3KB轻量替代，兼容React生态，适合性能优化

### 39. 现代运行时工具
- **类型**: 构建工具
- **观察记录**:
  - Bun - JavaScript运行时，比Node.js快10-20倍，内置打包器/测试器/包管理器，2026年增长最快
  - Deno - 安全运行时，内置TypeScript支持，标准库完善，适合边缘计算
  - Turbopack - Webpack替代品，Rust编写，比Vite快700倍，Next.js 15默认打包器

### 40. 类型安全全栈
- **类型**: 后端框架
- **观察记录**:
  - tRPC - 端到端类型安全，无需API层，前端直接调用后端函数，与TanStack Query完美集成
  - Prisma - 现代ORM，类型安全数据库访问，迁移管理内置，支持PostgreSQL/MySQL/SQLite
  - Supabase - Firebase开源替代，PostgreSQL + Auth + Storage + Realtime，TypeScript SDK完善

### 41. 边缘运行时框架
- **类型**: 后端框架
- **观察记录**:
  - Hono - 超快速Web框架，专为边缘运行时设计(Cloudflare Workers/Fastly/Lunar)，TypeScript-first
  - Elysia - Bun原生框架，类型安全，性能领先，2026年Bun生态核心
  - Nitro - Nuxt底层服务引擎，跨部署平台(VERCEL/NETLIFY/CLOUDFLARE)

### 42. 桌面移动端开发
- **类型**: 跨平台
- **观察记录**:
  - Tauri - Electron轻量替代，Rust后端+Web前端，包体积减少80%，安全性能更好
  - Capacitor - Ionic出品，渐进式Web应用原生打包，优于Cordova

### 43. 2026技术趋势补充
- **类型**: 技术趋势
- **观察记录**:
  - 零JS默认 - Astro引领，静态内容真正零JS，按需水合交互组件
  - 选择性水合 - 仅加载交互组件JS，而非整个框架
  - 跨框架混用 - Astro支持React/Vue/Svelte/Solid混用同一项目
  - Lighthouse 100分 - Astro站点常见表现，零JS天然优势
  - Bun爆发式增长 - 2026年最快运行时，兼容Node.js生态
  - Turbopack取代Vite - Webpack作者新作，Rust重写，性能飞跃

### 44. API协议与工具
- **类型**: 技术分类
- **观察记录**:
  - REST API - 公开API首选，开发者友好，最广泛支持，标准化程度最高
  - GraphQL - 灵活数据查询，单次请求获取所需数据，减少over-fetching，Schema Federation多团队协作
  - gRPC - 高性能RPC框架，Protocol Buffers序列化，微服务间通信首选，低延迟高吞吐
  - tRPC - TypeScript端到端类型安全，无需API层，前后端同语言必备
  - WebSocket - 实时双向通信，聊天/游戏/股票推送场景
  - SSE (Server-Sent Events) - 单向实时推送，比WebSocket简单，适合通知/订阅
  - Webhook - 事件驱动回调，支付/集成场景
  - AsyncAPI - 事件驱动API规范，异步消息队列标准
  - 2026趋势 - 混合采用，公开API用REST，内部用gRPC，前端用GraphQL/tRPC

### 45. 可观测性监控工具
- **类型**: DevOps工具
- **观察记录**:
  - Prometheus - 开源时序数据库，指标收集标准，Kubernetes生态核心
  - Grafana - 可视化仪表盘，多数据源支持，PLG Stack核心 (Prometheus/Loki/Grafana)
  - Loki - 日志聚合系统，Grafana Labs出品，与Grafana无缝集成
  - Tempo - 分布式追踪，OpenTelemetry兼容
  - OpenTelemetry - 可观测性标准，统一Metrics/Logs/Traces数据收集
  - Sentry - 错误监控和性能追踪，前端错误捕获首选
  - Datadog - 商业SaaS监控，全栈可观测性平台，云原生首选
  - New Relic - APM性能监控，灵活定价
  - Dynatrace - 企业级自动化监控，AI驱动
  - ELK Stack (Elasticsearch/Logstash/Kibana) - 日志搜索分析首选
  - SigNoz - 开源统一可观测性平台，Datadog开源替代
  - OpenObserve - 成本敏感团队首选，全开源方案

### 46. 测试框架生态
- **类型**: 开发工具
- **观察记录**:
  - Vitest - Vite原生单元测试，Jest兼容，HMR即时反馈，比Jest快10倍
  - Playwright - 微软出品E2E测试，跨浏览器 (Chromium/Firefox/WebKit)，原生并行，2026年首选
  - Cypress - 开发者友好E2E测试，浏览器内运行，实时重载，但并行需付费
  - Jest - Facebook出品单元测试，生态成熟，但性能不如Vitest
  - Testing Library - 用户行为测试，推荐用法，可访问性优先
  - MSW (Mock Service Worker) - API mocking，Service Worker拦截，网络层Mock
  - WebdriverIO - 浏览器自动化E2E测试，与Playwright类似
  - 2026黄金组合 - Vitest(单元) + Testing Library(组件) + Playwright(E2E) + MSW(API Mock)

### 47. 消息队列与流处理
- **类型**: 后端架构
- **观察记录**:
  - Apache Kafka - 分布式事件流平台，高吞吐量，消息/日志/事件流统一处理
  - RabbitMQ - 传统消息队列，AMQP协议，企业级可靠性
  - Redis Pub/Sub - 内存级消息分发，简单实时推送
  - Redis Streams - 轻量级流处理，持久化消息流
  - Apache Pulsar - 云原生消息流平台，Kafka替代品
  - ZeroMQ - 超轻量消息队列，嵌入式场景

### 48. 云原生基础设施
- **类型**: DevOps工具
- **观察记录**:
  - Kubernetes (K8s) - 容器编排标准，云原生操作系统
  - Docker - 容器化平台，应用打包分发标准
  - Helm - K8s包管理器，Charts应用模板
  - Istio - 服务网格，微服务通信管理
  - Envoy - 高性能代理，服务网格数据平面
  - argoCD - GitOps持续部署，K8s应用同步
  - Crossplane - 控制平面，基础设施即代码
  - Thanos - Prometheus长期存储，多集群监控

### 49. WebAssembly与边缘计算
- **类型**: 新兴技术
- **观察记录**:
  - WebAssembly (WASM) - 浏览器高性能二进制指令，Rust/C++/Go编译到Web
  - WASI - WebAssembly系统接口，服务端WASM标准
  - Cloudflare Workers - 边缘计算平台，全球分布式执行
  - Vercel Edge - Next.js边缘函数，无服务器函数
  - Netlify Edge Functions - 边缘计算CDN+Lambda
  - Deno Deploy - 全球边缘部署，TypeScript优先
  - Fastly Compute@Edge - 边缘即服务平台
  - 使用场景 - 视频编解码/密码学/3D渲染/游戏引擎/科学计算

---

## 关系列表（15个）

| 源实体 | 目标实体 | 关系类型 |
|--------|----------|----------|
| Memory MCP | MCP | 基于 |
| Memory MCP | Claude Code | 集成于 |
| Claude Code | MCP | 支持 |
| Memory MCP 全局安装 | Memory MCP 用户配置 | 配置于 |
| Memory MCP Skill v2.0 | Memory MCP 用户配置 | 关联 |
| Memory MCP 数据库路径 | Memory MCP 用户配置 | 存储位置 |
| memory-backup-2026-01-12.md | Memory MCP 用户配置 | 备份文件 |
| 大模型规则遵守失效案例 | 踩坑自动记录规则 | 验证了 |
| CLAUDE.md 配置文件 | Git Bash 命令兼容性问题 | 包含规则 |
| Git Bash 命令兼容性问题 | Claude Code PreToolUse Hook Bash兼容性方案 | solved_by |
| bash-compatibility-check | Claude Code PreToolUse Hook Bash兼容性方案 | implemented_by |
| MCP 全局配置文件 | .claude.json | 存储在 |
| Playwright MCP 全局配置 | MCP 全局配置文件 | 配置于 |
| code-simplifier | 插件与Skill区分规则 | 遵循 |
| code-simplifier 类型混淆 | code-simplifier | 涉及 |

---

## 标签索引

#AI - 3个实体
#踩坑 - 6个实体
#解决方案 - 3个实体
#规则 - 7个实体
#配置 - 10个实体
#Git - 2个实体
#Bash - 3个实体
#Windows - 3个实体
#记忆 - 5个实体
#MCP - 8个实体
#前端框架 - 4个实体
#后端框架 - 4个实体
#DevOps - 4个实体
#技术趋势 - 2个实体
#教训 - 2个实体

---

**导出完成** ✅

如需搜索特定技术栈，可以告诉我关键词，我会帮您在知识图谱中查找。
