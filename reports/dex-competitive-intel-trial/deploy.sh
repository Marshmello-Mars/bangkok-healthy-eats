#!/bin/bash

# Bangkok Healthy Eats - 快速部署腳本

echo "🚀 開始部署 Bangkok Healthy Eats 應用..."
echo ""

# 檢查是否在正確的目錄
if [ ! -f "package.json" ]; then
    echo "❌ 錯誤：請在專案根目錄執行此腳本"
    exit 1
fi

# 檢查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未檢測到 Node.js，請先安裝 Node.js"
    echo "   訪問：https://nodejs.org"
    exit 1
fi

echo "✅ 檢測到 Node.js $(node --version)"
echo ""

# 安裝依賴
echo "📦 安裝依賴套件..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依賴安裝失敗"
    exit 1
fi

echo "✅ 依賴安裝完成"
echo ""

# 檢查 Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "📥 安裝 Vercel CLI..."
    npm install -g vercel
fi

echo "✅ Vercel CLI 已準備就緒"
echo ""

# 構建專案
echo "🔨 構建專案..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ 構建失敗，請檢查錯誤訊息"
    exit 1
fi

echo "✅ 構建成功"
echo ""

# 部署到 Vercel
echo "🌐 開始部署到 Vercel..."
echo "   請按照提示登入並確認設置"
echo ""

vercel --prod

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 部署成功！"
    echo "   你的應用已經上線，可以分享給其他人了！"
else
    echo ""
    echo "❌ 部署失敗，請檢查錯誤訊息"
    echo "   或者使用 Vercel 網頁界面部署：https://vercel.com"
fi

