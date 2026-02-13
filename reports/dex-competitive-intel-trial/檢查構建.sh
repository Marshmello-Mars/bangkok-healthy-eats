#!/bin/bash

# 檢查本地構建是否成功

echo "🔍 檢查專案構建..."
echo ""

cd "/Users/soso/Documents/New project/reports/dex-competitive-intel-trial"

# 檢查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未檢測到 Node.js"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 安裝依賴
echo "📦 安裝依賴..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依賴安裝失敗"
    exit 1
fi

echo "✅ 依賴安裝完成"
echo ""

# 檢查 TypeScript
echo "🔍 檢查 TypeScript..."
npx tsc --noEmit

if [ $? -ne 0 ]; then
    echo "❌ TypeScript 檢查失敗，請修復錯誤"
    exit 1
fi

echo "✅ TypeScript 檢查通過"
echo ""

# 構建專案
echo "🔨 構建專案..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 構建成功！"
    echo ""
    echo "✅ 本地構建正常，問題可能在 Vercel 配置"
    echo "   建議："
    echo "   1. 檢查 Vercel 的 Build Logs"
    echo "   2. 確保所有文件都已推送到 GitHub"
    echo "   3. 在 Vercel 中重新部署"
else
    echo ""
    echo "❌ 構建失敗"
    echo "   請修復錯誤後再推送"
    exit 1
fi

