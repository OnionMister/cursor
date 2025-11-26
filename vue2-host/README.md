# Vue 2 Host Application

这是一个 Vue 2 宿主应用，通过 Webpack Module Federation 消费 Vue 3 远程组件。

## 启动

**重要：必须先启动 Vue 3 远程应用！**

```bash
npm install
npm run dev
```

应用将运行在：http://localhost:3000

## 使用远程组件

```javascript
import { loadRemoteComponent } from './utils/remoteComponentLoader';

export default {
  async mounted() {
    const RemoteButton = await loadRemoteComponent('vue3Remote', './Button');
    this.$options.components.RemoteButton = RemoteButton;
  }
}
```

## 适配器

`src/utils/remoteComponentLoader.js` 提供了 Vue 3 到 Vue 2 的组件适配功能。
