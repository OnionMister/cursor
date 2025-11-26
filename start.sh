#!/bin/bash

echo "======================================"
echo "Vue 2 & Vue 3 Module Federation Demo"
echo "======================================"
echo ""

# 检查是否在正确的目录
if [ ! -d "vue3-remote" ] || [ ! -d "vue2-host" ]; then
    echo "❌ 错误：请在项目根目录运行此脚本"
    exit 1
fi

# 检查依赖
echo "📦 检查依赖..."

if [ ! -d "vue3-remote/node_modules" ]; then
    echo "⚠️  Vue 3 远程应用缺少依赖，正在安装..."
    cd vue3-remote
    npm install
    cd ..
fi

if [ ! -d "vue2-host/node_modules" ]; then
    echo "⚠️  Vue 2 宿主应用缺少依赖，正在安装..."
    cd vue2-host
    npm install
    cd ..
fi

echo ""
echo "✅ 依赖检查完成！"
echo ""
echo "======================================"
echo "启动说明"
echo "======================================"
echo ""
echo "请按照以下步骤操作："
echo ""
echo "1️⃣  打开第一个终端，运行："
echo "   cd vue3-remote && npm run dev"
echo ""
echo "2️⃣  等待 Vue 3 应用启动后，打开第二个终端，运行："
echo "   cd vue2-host && npm run dev"
echo ""
echo "3️⃣  打开浏览器访问："
echo "   http://localhost:3000"
echo ""
echo "======================================"
echo ""
echo "提示：按 Ctrl+C 停止任一应用"
echo ""
