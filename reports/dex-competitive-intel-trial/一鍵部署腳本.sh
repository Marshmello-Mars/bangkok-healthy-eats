#!/bin/bash

# Bangkok Healthy Eats - 一鍵部署腳本
# 這個腳本會幫你完成所有 Git 和推送步驟

echo "🚀 Bangkok Healthy Eats - 一鍵部署腳本"
echo "=========================================="
echo ""

# 進入專案目錄
cd "/Users/soso/Documents/New project/reports/dex-competitive-intel-trial"

# 檢查是否在正確的目錄
if [ ! -f "package.json" ]; then
    echo "❌ 錯誤：請在專案根目錄執行此腳本"
    exit 1
fi

echo "✅ 專案目錄正確"
echo ""

# 步驟 1: 檢查 Git 狀態
echo "📋 步驟 1: 檢查 Git 狀態..."
git status
echo ""

# 步驟 2: 添加所有文件
echo "📦 步驟 2: 添加所有文件到 Git..."
git add .
echo "✅ 文件已添加"
echo ""

# 步驟 3: 提交
echo "💾 步驟 3: 提交更改..."
read -p "請輸入 commit 訊息（直接按 Enter 使用默認）: " COMMIT_MSG
if [ -z "$COMMIT_MSG" ]; then
    COMMIT_MSG="Bangkok Healthy Eats - Ready for deployment"
fi

git commit -m "$COMMIT_MSG"
echo "✅ 更改已提交"
echo ""

# 步驟 4: 檢查 remote
echo "🔗 步驟 4: 檢查 Git remote..."
if git remote -v | grep -q "github.com"; then
    echo "✅ Git remote 已設置"
    git remote -v
else
    echo "⚠️  Git remote 未設置"
    echo ""
    read -p "請輸入你的 GitHub 用戶名: " GITHUB_USER
    if [ -z "$GITHUB_USER" ]; then
        echo "❌ GitHub 用戶名不能為空"
        exit 1
    fi
    
    git remote add origin https://github.com/${GITHUB_USER}/bangkok-healthy-eats.git
    echo "✅ Git remote 已設置"
fi
echo ""

# 步驟 5: 設置分支
echo "🌿 步驟 5: 設置主分支..."
git branch -M main
echo "✅ 分支已設置為 main"
echo ""

# 步驟 6: 推送到 GitHub
echo "🚀 步驟 6: 推送到 GitHub..."
echo ""
echo "⚠️  如果要求輸入密碼，請使用 GitHub Personal Access Token"
echo "   獲取 Token: https://github.com/settings/tokens"
echo "   需要 'repo' 權限"
echo ""
echo "如果推送失敗，可以使用以下命令（替換 YOUR_TOKEN）："
echo "git push https://YOUR_TOKEN@github.com/$(git remote get-url origin | sed 's/.*github.com[:/]\([^/]*\)\/.*/\1/')/bangkok-healthy-eats.git main"
echo ""

read -p "按 Enter 開始推送，或按 Ctrl+C 取消..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 成功！代碼已推送到 GitHub"
    echo ""
    echo "✅ 下一步："
    echo "   1. 訪問 https://vercel.com"
    echo "   2. 使用 GitHub 登入"
    echo "   3. 點擊 'Add New Project'"
    echo "   4. 選擇 'bangkok-healthy-eats' 倉庫"
    echo "   5. 點擊 'Deploy'"
    echo ""
    echo "📝 GitHub 倉庫 URL:"
    git remote get-url origin
else
    echo ""
    echo "❌ 推送失敗"
    echo ""
    echo "💡 解決方法："
    echo "   1. 確保 GitHub 倉庫已創建"
    echo "   2. 使用 Personal Access Token 推送"
    echo "   3. 或手動執行：git push -u origin main"
fi

