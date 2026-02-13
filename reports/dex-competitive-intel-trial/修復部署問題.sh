#!/bin/bash

# 修復 Vercel 部署問題的腳本

echo "🔧 開始修復部署問題..."
echo ""

# 進入專案目錄
cd "/Users/soso/Documents/New project/reports/dex-competitive-intel-trial"

# 步驟 1: 更新 Git remote URL
echo "📝 步驟 1: 更新 Git remote URL..."
git remote set-url origin https://github.com/Marshmello-Mars/bangkok-healthy-eats.git
echo "✅ Remote URL 已更新"
echo ""

# 步驟 2: 檢查當前狀態
echo "📋 步驟 2: 檢查 Git 狀態..."
git status
echo ""

# 步驟 3: 添加所有文件
echo "📦 步驟 3: 添加所有專案文件..."
git add .
echo "✅ 文件已添加"
echo ""

# 步驟 4: 提交更改
echo "💾 步驟 4: 提交更改..."
git commit -m "Complete Bangkok Healthy Eats app - ready for deployment"
echo "✅ 更改已提交"
echo ""

# 步驟 5: 推送到 GitHub
echo "🚀 步驟 5: 推送到 GitHub..."
echo "   這可能需要輸入 GitHub 用戶名和密碼/Token"
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 成功！代碼已推送到 GitHub"
    echo ""
    echo "✅ 現在可以回到 Vercel："
    echo "   1. 刷新 Vercel 頁面"
    echo "   2. 或者點擊 'Redeploy' 按鈕"
    echo "   3. 部署應該可以正常進行了"
else
    echo ""
    echo "❌ 推送失敗，可能的原因："
    echo "   - GitHub 用戶名或密碼錯誤"
    echo "   - 需要使用 Personal Access Token（而不是密碼）"
    echo ""
    echo "💡 解決方法："
    echo "   1. 訪問：https://github.com/settings/tokens"
    echo "   2. 生成新的 token（選擇 'repo' 權限）"
    echo "   3. 使用 token 作為密碼"
    echo "   4. 重新執行此腳本"
fi

