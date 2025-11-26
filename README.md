# Vue 2 & Vue 3 Module Federation 示例

这是一个完整的示例项目，展示如何使用 Webpack 5 Module Federation 在 Vue 2.7.14 和 Vue 3.5.11 项目之间共享组件。

## 🎯 项目结构

```
/workspace
├── vue3-remote/          # Vue 3 远程应用（提供组件）
│   ├── src/
│   │   ├── components/   # 共享的组件
│   │   │   ├── Button.vue
│   │   │   ├── Card.vue
│   │   │   └── Counter.vue
│   │   ├── App.vue
│   │   └── main.js
│   ├── public/
│   ├── webpack.config.js
│   └── package.json
│
└── vue2-host/            # Vue 2 宿主应用（消费组件）
    ├── src/
    │   ├── components/
    │   │   └── LocalComponent.vue
    │   ├── utils/
    │   │   └── remoteComponentLoader.js  # Vue 3 到 Vue 2 适配器
    │   ├── App.vue
    │   └── main.js
    ├── public/
    ├── webpack.config.js
    └── package.json
```

## 🚀 快速开始

### 前置要求

- Node.js >= 14.x
- npm >= 6.x

### 安装依赖

#### 1. 安装 Vue 3 远程应用依赖

```bash
cd vue3-remote
npm install
```

#### 2. 安装 Vue 2 宿主应用依赖

```bash
cd vue2-host
npm install
```

### 运行项目

**重要：必须先启动 Vue 3 远程应用，再启动 Vue 2 宿主应用**

#### 1. 启动 Vue 3 远程应用（终端 1）

```bash
cd vue3-remote
npm run dev
```

应用将运行在：http://localhost:3001

#### 2. 启动 Vue 2 宿主应用（终端 2）

```bash
cd vue2-host
npm run dev
```

应用将运行在：http://localhost:3000

### 访问应用

- **Vue 2 宿主应用**：http://localhost:3000
  - 展示 Vue 2 本地组件和从 Vue 3 远程加载的组件
- **Vue 3 远程应用**：http://localhost:3001
  - 展示可供共享的 Vue 3 组件

## 📦 技术栈

### Vue 3 远程应用
- Vue 3.5.11
- Webpack 5.89.0
- vue-loader 17.x
- @vue/compiler-sfc 3.5.11

### Vue 2 宿主应用
- Vue 2.7.14
- Webpack 5.89.0
- vue-loader 15.x
- vue-template-compiler 2.7.14

## 🔧 核心配置

### Vue 3 远程应用 - webpack.config.js

```javascript
new ModuleFederationPlugin({
  name: 'vue3Remote',
  filename: 'remoteEntry.js',
  exposes: {
    './Button': './src/components/Button.vue',
    './Card': './src/components/Card.vue',
    './Counter': './src/components/Counter.vue',
  },
  shared: {
    vue: {
      singleton: true,
      requiredVersion: '^3.5.11',
    },
  },
})
```

### Vue 2 宿主应用 - webpack.config.js

```javascript
new ModuleFederationPlugin({
  name: 'vue2Host',
  remotes: {
    vue3Remote: 'vue3Remote@http://localhost:3001/remoteEntry.js',
  },
  shared: {
    vue: {
      singleton: false,
      requiredVersion: '^2.7.14',
    },
  },
})
```

## 🔌 组件适配器

项目包含一个关键的适配器 (`vue2-host/src/utils/remoteComponentLoader.js`)，用于：

1. **加载远程组件**：从 Vue 3 远程应用动态加载组件
2. **适配 Vue 3 到 Vue 2**：
   - 将 Vue 3 组件包装为 Vue 2 可识别的格式
   - 处理 props 传递和事件转发
   - 管理 Vue 3 组件的生命周期
3. **错误处理**：提供友好的错误提示

### 使用方法

```javascript
import { loadRemoteComponent } from './utils/remoteComponentLoader';

export default {
  async mounted() {
    // 加载远程组件
    const RemoteButton = await loadRemoteComponent('vue3Remote', './Button');
    
    // 注册到当前组件
    this.$options.components.RemoteButton = RemoteButton;
  }
}
```

## 📝 可用组件

### Button 组件
```vue
<remote-button @click="handleClick" type="primary">
  Click Me
</remote-button>
```

**Props:**
- `type`: 'primary' | 'success' | 'danger' | 'warning'

**Events:**
- `click`: 点击事件

### Card 组件
```vue
<remote-card title="标题" description="描述">
  <template #footer>
    <button>操作</button>
  </template>
</remote-card>
```

**Props:**
- `title`: string - 卡片标题
- `description`: string - 卡片描述

**Slots:**
- `default`: 卡片主体内容
- `footer`: 卡片底部内容

### Counter 组件
```vue
<remote-counter :initial-count="10" />
```

**Props:**
- `initialCount`: number - 初始计数值

## 🎨 特性

✅ **跨框架组件共享**：Vue 3 组件可在 Vue 2 应用中使用  
✅ **热模块替换**：开发时支持 HMR  
✅ **Props 和 Events**：完整的 props 传递和事件处理  
✅ **Slots 支持**：支持默认和命名插槽  
✅ **错误处理**：优雅的错误提示和降级处理  
✅ **TypeScript 友好**：易于扩展支持 TypeScript  

## ⚠️ 注意事项

1. **启动顺序**：必须先启动 Vue 3 远程应用，再启动 Vue 2 宿主应用
2. **端口配置**：
   - Vue 3 远程应用：3001
   - Vue 2 宿主应用：3000
3. **Vue 版本隔离**：两个应用使用各自的 Vue 版本（不共享）
4. **Composition API**：Vue 3 组件使用 Composition API 时需要特别注意
5. **生产环境**：生产环境需要配置正确的 publicPath

## 🔍 故障排查

### 问题：Remote container not found

**原因**：Vue 3 远程应用未启动或端口错误

**解决**：确保 Vue 3 应用运行在 http://localhost:3001

### 问题：Failed to load remote component

**原因**：组件路径错误或网络问题

**解决**：
1. 检查 webpack.config.js 中的 exposes 配置
2. 检查网络请求是否成功
3. 查看浏览器控制台错误信息

### 问题：组件样式丢失

**原因**：CSS 加载器配置问题

**解决**：确保两个项目都正确配置了 style-loader 和 css-loader

## 🚢 生产环境部署

### 修改 publicPath

**vue3-remote/webpack.config.js:**
```javascript
output: {
  publicPath: 'https://your-vue3-app.com/',
}
```

**vue2-host/webpack.config.js:**
```javascript
remotes: {
  vue3Remote: 'vue3Remote@https://your-vue3-app.com/remoteEntry.js',
}
```

### 构建生产版本

```bash
# Vue 3 远程应用
cd vue3-remote
npm run build

# Vue 2 宿主应用
cd vue2-host
npm run build
```

## 📚 扩展阅读

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Vue 2.7 Release Notes](https://blog.vuejs.org/posts/vue-2-7-naruto.html)
- [Vue 3 Migration Guide](https://v3-migration.vuejs.org/)

## 📄 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
