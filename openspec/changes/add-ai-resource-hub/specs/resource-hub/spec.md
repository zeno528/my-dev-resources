## ADDED Requirements

### Requirement: 资源分类展示

系统SHALL按照资源类型（MCP服务器、Skills、技术栈）分类展示资源。

#### Scenario: 查看MCP服务器列表
- **WHEN** 用户访问资源页面并选择"MCP服务器"分类
- **THEN** 显示所有已添加的MCP服务器资源卡片

#### Scenario: 查看Skills列表
- **WHEN** 用户访问资源页面并选择"Skills"分类
- **THEN** 显示所有已添加的Skills资源卡片

#### Scenario: 查看技术栈列表
- **WHEN** 用户访问资源页面并选择"技术栈"分类
- **THEN** 显示所有已添加的技术栈资源卡片

### Requirement: 资源卡片展示

每个资源SHALL以卡片形式展示，包含名称、描述、标签和直达链接。

#### Scenario: 显示资源基本信息
- **WHEN** 资源卡片渲染时
- **THEN** 显示资源名称、简短描述、相关标签和访问按钮

#### Scenario: 一键直达资源
- **WHEN** 用户点击资源卡片的访问按钮
- **THEN** 在新标签页打开对应的资源网站

### Requirement: 资源搜索和筛选

系统SHALL支持通过关键词搜索资源，并支持按标签筛选。

#### Scenario: 关键词搜索
- **WHEN** 用户在搜索框输入关键词
- **THEN** 实时显示名称或描述包含该关键词的资源

#### Scenario: 标签筛选
- **WHEN** 用户点击某个标签
- **THEN** 仅显示带有该标签的资源

#### Scenario: 清除筛选
- **WHEN** 用户清除搜索关键词或取消标签选择
- **THEN** 显示所有资源

### Requirement: 资源管理

管理员SHALL能够添加、编辑和删除资源。

#### Scenario: 添加新资源
- **WHEN** 管理员提交新资源表单
- **THEN** 资源被添加到对应分类并立即显示

#### Scenario: 编辑资源
- **WHEN** 管理员修改资源信息并保存
- **THEN** 资源信息更新并反映在列表中

#### Scenario: 删除资源
- **WHEN** 管理员确认删除资源
- **THEN** 资源从列表中移除

### Requirement: 响应式设计

系统SHALL在不同设备尺寸上提供良好的用户体验。

#### Scenario: 桌面端展示
- **WHEN** 用户在桌面设备（宽度≥1024px）访问
- **THEN** 资源卡片以网格布局显示，每行3-4个

#### Scenario: 平板端展示
- **WHEN** 用户在平板设备（768px≤宽度<1024px）访问
- **THEN** 资源卡片以网格布局显示，每行2个

#### Scenario: 移动端展示
- **WHEN** 用户在移动设备（宽度<768px）访问
- **THEN** 资源卡片以单列列表布局显示

### Requirement: 资源数据结构

每个资源SHALL包含以下属性：id、name、description、category、url、tags、icon。

#### Scenario: 完整的资源对象
- **WHEN** 创建资源对象
- **THEN** 包含所有必需字段且数据类型正确

#### Scenario: 可选的icon字段
- **WHEN** 资源未指定icon
- **THEN** 使用默认图标
