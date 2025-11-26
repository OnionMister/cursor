# 更新日志

## [1.0.0] - 2025-11-26

### 新增
- ✅ 创建 Vue 3 远程应用（端口 3001）
  - Button 组件（支持 primary、success、danger、warning 类型）
  - Card 组件（支持标题、描述和插槽）
  - Counter 组件（使用 Composition API）
  
- ✅ 创建 Vue 2 宿主应用（端口 3000）
  - 本地 Vue 2 组件示例
  - 远程组件加载功能
  - Vue 3 到 Vue 2 适配器

- ✅ Webpack Module Federation 配置
  - Vue 3 应用暴露组件
  - Vue 2 应用消费组件
  - 版本隔离配置

- ✅ 核心功能
  - Props 传递
  - 事件处理
  - 插槽支持（默认和命名插槽）
  - 生命周期管理
  - 错误处理和降级

- ✅ 文档
  - 完整的 README
  - 快速启动指南
  - 项目架构说明
  - 启动脚本

### 技术栈
- Vue 2.7.14
- Vue 3.5.11
- Webpack 5.89.0
- Module Federation
