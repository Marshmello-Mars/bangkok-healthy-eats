#!/bin/bash

# 使用 Token 在 URL 中直接推送（不需要在終端機輸入密碼）

echo "🔧 使用 Token 在 URL 中推送..."
echo ""

# 提示用戶輸入 token
echo "請按照以下步驟操作："
echo ""
echo "1. 訪問：https://github.com/settings/tokens"
echo "2. 如果還沒有 token，點擊 'Generate new token' → 'Generate new token (classic)'"
echo "3. 勾選 'repo' 權限"
echo "4. 點擊 'Generate token'"
echo "5. 複製 token（只會顯示一次）"
echo ""
read -p "請貼上你的 GitHub Personal Access Token: " GITHUB_TOKEN

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ Token 不能為空"
    exit 1
fi

echo ""
echo "🚀 開始推送..."

# 使用 token 在 URL 中推送
git push https://${GITHUB_TOKEN}@github.com/Marshmello-Mars/bangkok-healthy-eats.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 成功！代碼已推送到 GitHub"
    echo ""
    echo "✅ 現在可以回到 Vercel 刷新頁面並重新部署了！"
    echo ""
    echo "💡 提示：為了安全，建議執行以下命令清除終端機歷史："
    echo "   history -c"
else
    echo ""
    echo "❌ 推送失敗，請檢查："
    echo "   1. Token 是否正確"
    echo "   2. Token 是否有 'repo' 權限"
    echo "   3. 倉庫名稱是否正確"
fi

