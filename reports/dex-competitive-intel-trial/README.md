# Bangkok Healthy Eats & Nutrition

一個幫助在曼谷找到健康餐廳並追蹤營養目標的應用程式。

## 功能特色

- 🗺️ **餐廳地標搜尋**：根據區域、Wi-Fi、素食等條件篩選餐廳
- 📊 **營養追蹤**：追蹤熱量、蛋白質、纖維、糖、鈉等營養指標
- 📱 **多語言支援**：支援中文、英文、泰文
- 🎨 **主題切換**：白色主題和泰國色系主題
- 📈 **目標設定**：減脂、維持、增肌三種目標模式
- 💡 **點餐指南**：提供健康點餐建議和熱量陷阱提醒
- 🎁 **合作優惠**：展示合作餐廳和服務的優惠資訊

## 技術棧

- **Next.js 14** - React 框架
- **TypeScript** - 類型安全
- **Tailwind CSS** - 樣式設計
- **Radix UI** - 無障礙 UI 組件
- **Lucide React** - 圖標庫

## 開始使用

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

在瀏覽器中打開 [http://localhost:3000](http://localhost:3000) 查看應用。

### 建置生產版本

```bash
npm run build
npm start
```

## 部署

### Vercel（推薦）

1. 將代碼推送到 GitHub
2. 在 [Vercel](https://vercel.com) 導入專案
3. Vercel 會自動檢測 Next.js 並部署

### 其他平台

此專案也可以部署到：
- Netlify
- Railway
- Render
- 任何支援 Next.js 的平台

## 未來改進

- [ ] 整合 Google Places API 獲取真實餐廳數據
- [ ] 整合營養數據 API（如 USDA FoodData Central）
- [ ] 添加地圖視圖
- [ ] 用戶帳號和數據持久化
- [ ] 社交分享功能
- [ ] 推送通知

## 授權

MIT License

