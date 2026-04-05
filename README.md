# AI File Organizer Website

官方網站 - AI 檔案管家應用程式

## 功能

✅ **3 個設計風格可切換**
- 極簡現代風
- 彩色活力風
- 專業商務風

✅ **40+ 語言支持**
- 中文（繁體、簡體）
- 英文、日文、韓文
- 西班牙文、法文、德文、義大利文、葡萄牙文
- 俄文、阿拉伯文、泰文、越南文、印尼文
- 菲律賓文、馬來文、土耳其文、波蘭文、荷蘭文
- 瑞典文、丹麥文、芬蘭文、挪威文、希臘文
- 捷克文、匈牙利文、羅馬尼亞文、烏克蘭文、希伯來文
- 印地文、孟加拉文、巴基斯坦文、泰米爾文、馬拉地文
- 古吉拉特文、坎納達文、特盧固文、馬拉雅拉姆文、烏爾都文
- 柬埔寨文、寮文、緬甸文

✅ **完整頁面**
- 首頁（Hero Section、功能卡片、用戶評價）
- 功能介紹
- 定價
- 下載
- 常見問題
- 聯絡我們

✅ **現代設計**
- 響應式設計（手機、平板、電腦）
- 深色模式支持
- 流暢的動畫和過渡
- 優化的性能

## 技術棧

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel

## 快速開始

### 安裝依賴

```bash
npm install
# 或
pnpm install
```

### 開發

```bash
npm run dev
# 或
pnpm dev
```

訪問 http://localhost:3000

### 構建

```bash
npm run build
npm start
# 或
pnpm build
pnpm start
```

## 部署到 Vercel

### 方法 1：使用 Vercel CLI

```bash
npm install -g vercel
vercel
```

### 方法 2：連接 GitHub

1. 推送代碼到 GitHub
2. 訪問 https://vercel.com
3. 導入項目
4. 自動部署

## 文件結構

```
ai-file-organizer-website/
├── app/
│   ├── page.tsx          # 主頁面
│   ├── layout.tsx        # 根佈局
│   └── globals.css       # 全局樣式
├── components/
│   ├── Header.tsx        # 頭部（語言/風格切換）
│   ├── Hero.tsx          # 英雄區
│   ├── Features.tsx      # 功能
│   ├── Testimonials.tsx  # 用戶評價
│   ├── Pricing.tsx       # 定價
│   ├── Download.tsx      # 下載
│   ├── FAQ.tsx           # 常見問題
│   ├── Contact.tsx       # 聯絡
│   └── Footer.tsx        # 頁腳
├── public/
│   └── locales/
│       └── translations.json  # 40+ 語言翻譯
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 自訂

### 更改顏色

編輯 `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: '#0a7ea4',
      // 添加更多顏色
    },
  },
},
```

### 添加新語言

編輯 `public/locales/translations.json` 並添加新語言代碼。

### 修改內容

編輯各個組件文件，使用 `t` 對象訪問翻譯。

## 性能優化

- ✅ 圖片優化
- ✅ 代碼分割
- ✅ 懶加載
- ✅ CSS 最小化
- ✅ JavaScript 最小化

## 瀏覽器支持

- Chrome (最新)
- Firefox (最新)
- Safari (最新)
- Edge (最新)

## 許可證

MIT

## 聯絡

contact@ai-file-organizer.com
