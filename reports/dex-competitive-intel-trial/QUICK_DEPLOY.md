# 🚀 快速部署指南

## 方法 1: 使用 Vercel 網頁界面（最簡單，推薦）

### 步驟：

1. **訪問 Vercel**
   - 打開瀏覽器訪問：https://vercel.com
   - 使用 GitHub 帳號登入（如果沒有，先註冊）

2. **導入專案**
   - 點擊右上角 "Add New..." → "Project"
   - 如果還沒有連接 GitHub，點擊 "Import Git Repository"
   - 授權 Vercel 訪問你的 GitHub

3. **創建 GitHub 倉庫（如果還沒有）**
   ```bash
   # 在終端機執行：
   cd /Users/soso/Documents/New\ project/reports/dex-competitive-intel-trial
   git add .
   git commit -m "Bangkok Healthy Eats app"
   # 然後在 GitHub 創建新倉庫，並執行：
   git remote add origin https://github.com/你的用戶名/bangkok-healthy-eats.git
   git push -u origin main
   ```

4. **在 Vercel 部署**
   - 選擇你剛創建的 GitHub 倉庫
   - Vercel 會自動檢測 Next.js
   - 點擊 "Deploy" 按鈕
   - 等待 2-3 分鐘完成部署

5. **獲得分享連結**
   - 部署完成後，Vercel 會提供一個 URL
   - 格式：`https://bangkok-healthy-eats.vercel.app`
   - 這個連結可以立即分享給任何人！

## 方法 2: 使用 Vercel CLI（需要安裝 Node.js）

如果你已經安裝了 Node.js 和 npm：

```bash
# 1. 安裝 Vercel CLI
npm i -g vercel

# 2. 在專案目錄執行
cd /Users/soso/Documents/New\ project/reports/dex-competitive-intel-trial
vercel

# 3. 按照提示操作：
# - 登入 Vercel 帳號
# - 選擇專案設置
# - 等待部署完成
```

## 方法 3: 使用 Netlify（替代方案）

1. 訪問 https://netlify.com
2. 使用 GitHub 登入
3. 點擊 "Add new site" → "Import an existing project"
4. 選擇你的 GitHub 倉庫
5. 構建設置：
   - Build command: `npm install && npm run build`
   - Publish directory: `.next`
6. 點擊 "Deploy site"

## ⚡ 最快的方式

如果你想要最快部署，推薦使用 **Vercel 網頁界面**，只需要：
1. 將代碼推送到 GitHub（5分鐘）
2. 在 Vercel 點擊幾下（2分鐘）
3. 獲得可分享的連結！

## 📝 注意事項

- 首次部署可能需要 3-5 分鐘
- 之後每次更新代碼，推送到 GitHub 會自動重新部署
- Vercel 免費方案完全足夠使用，無需信用卡

