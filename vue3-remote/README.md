# Vue 3 Remote Application

这是一个 Vue 3 远程应用，通过 Webpack Module Federation 对外提供组件。

## 启动

```bash
npm install
npm run dev
```

应用将运行在：http://localhost:3001

## 暴露的组件

- `./Button` - 按钮组件
- `./Card` - 卡片组件  
- `./Counter` - 计数器组件

## 开发

1. 在 `src/components/` 中添加新组件
2. 在 `webpack.config.js` 的 `exposes` 中注册组件
3. 重启开发服务器
