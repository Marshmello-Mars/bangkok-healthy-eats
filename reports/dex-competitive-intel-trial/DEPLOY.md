# 部署指南

## 快速部署到 Vercel（推薦）

Vercel 是部署 Next.js 應用的最佳選擇，提供免費方案且設置簡單。

### 步驟 1: 準備代碼

確保所有文件都已提交到 Git：

```bash
git init
git add .
git commit -m "Initial commit"
```

### 步驟 2: 推送到 GitHub

1. 在 GitHub 創建新倉庫
2. 將代碼推送到 GitHub：

```bash
git remote add origin https://github.com/你的用戶名/bangkok-healthy-eats.git
git push -u origin main
```

### 步驟 3: 部署到 Vercel

1. 訪問 [vercel.com](https://vercel.com)
2. 使用 GitHub 帳號登入
3. 點擊 "Add New Project"
4. 選擇你的 GitHub 倉庫
5. Vercel 會自動檢測 Next.js 配置
6. 點擊 "Deploy"

部署完成後，Vercel 會提供一個 URL（例如：`https://bangkok-healthy-eats.vercel.app`）

## 其他免費部署選項

### Netlify

1. 訪問 [netlify.com](https://netlify.com)
2. 連接 GitHub 倉庫
3. 構建設置：
   - Build command: `npm run build`
   - Publish directory: `.next`
4. 點擊 "Deploy site"

### Railway

1. 訪問 [railway.app](https://railway.app)
2. 連接 GitHub 倉庫
3. Railway 會自動檢測並部署

### Render

1. 訪問 [render.com](https://render.com)
2. 創建新的 Web Service
3. 連接 GitHub 倉庫
4. 構建命令: `npm install && npm run build`
5. 啟動命令: `npm start`

## 環境變數（可選）

如果需要整合第三方 API，可以在部署平台設置環境變數：

- `GOOGLE_PLACES_API_KEY` - Google Places API 密鑰
- `NUTRITION_API_KEY` - 營養數據 API 密鑰

## 自定義域名

所有平台都支持添加自定義域名：

1. 在平台設置中找到 "Domains"
2. 添加你的域名
3. 按照指示更新 DNS 設置

## 持續部署

一旦設置完成，每次推送到 GitHub 主分支都會自動觸發重新部署。

