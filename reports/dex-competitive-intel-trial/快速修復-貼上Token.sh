#!/bin/bash

# 快速修復：配置 Git 使用 Keychain，避免每次輸入 token

echo "🔧 配置 Git 認證助手..."
echo ""

# 配置 Git 使用 macOS Keychain
git config --global credential.helper osxkeychain

echo "✅ Git 已配置為使用 macOS Keychain"
echo ""
echo "📝 現在重新執行推送："
echo "   1. 這次會要求輸入 token"
echo "   2. 輸入後會自動保存到 Keychain"
echo "   3. 以後就不需要再輸入了"
echo ""

# 重新執行推送
echo "🚀 開始推送..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 成功！代碼已推送到 GitHub"
    echo "✅ Token 已保存到 Keychain，以後不需要再輸入"
    echo ""
    echo "現在可以回到 Vercel 刷新頁面並重新部署了！"
else
    echo ""
    echo "❌ 推送失敗"
    echo ""
    echo "💡 請嘗試："
    echo "   1. 確保 token 有 'repo' 權限"
    echo "   2. 確保 token 沒有過期"
    echo "   3. 在終端機中按 Cmd+V 貼上 token（不會顯示字符是正常的）"
    echo "   4. 按 Enter 提交"
fi

