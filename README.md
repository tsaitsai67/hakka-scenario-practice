# 客語情境對話練習網

使用 Node.js + Express 建立後端 API，前端使用 HTML、Tailwind CSS CDN 與原生 JavaScript。網站提供生活情境對話、客語詞彙、示範語音播放、瀏覽器語音辨識、單元測驗、學習紀錄與排行榜。

## 功能

- 市場買菜、餐廳點餐、問路交通、家庭日常等情境
- 客語句子、華語翻譯與拼音提示
- 使用瀏覽器 Speech Synthesis 播放句子（語音可能不是標準客語）
- 使用 Web Speech API 嘗試語音辨識；支援度依瀏覽器而異，建議 Chrome
- 單元小測驗、練習紀錄與排行榜
- 暱稱儲存在瀏覽器 localStorage

> 此專案是可執行的教學示範版。伺服器端練習紀錄目前存在記憶體中，重新啟動或 Render 重新部署後會清空。正式環境建議接入 PostgreSQL、MongoDB 或其他持久化資料庫，並加入登入、權限、資料驗證與真正的客語音檔／ASR 服務。

## 專案目錄

```text
hakka-scenario-practice/
├── public/
│   └── index.html       # 前端頁面、Tailwind CSS 與互動程式
├── .env.example         # 環境變數範例
├── .gitignore           # 排除 node_modules、.env 等
├── package.json         # npm 套件、啟動指令、Node 版本
├── README.md             # 安裝與部署說明
└── server.js             # Express 伺服器與 API
```

## 本機執行

需求：Node.js 20 或以上版本、npm。

```bash
# 1. 進入專案資料夾
cd hakka-scenario-practice

# 2. 安裝套件
npm install

# 3. 複製環境變數範例（Windows PowerShell）
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env

# 4. 啟動
npm start
```

開啟 `http://localhost:3000`。

`.env` 範例中的 `PORT` 僅供本機使用。此程式直接讀取 `process.env.PORT`，Render 會自動提供該環境變數，不需要在 Render 手動固定埠號。

開發模式可執行：

```bash
npm run dev
```

## API

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/health` | 健康檢查 |
| GET | `/api/scenarios` | 取得所有情境 |
| GET | `/api/scenarios/:id` | 取得單一情境 |
| POST | `/api/records` | 儲存練習或測驗紀錄 |
| GET | `/api/records` | 取得最近紀錄 |
| GET | `/api/leaderboard` | 取得排行榜 |
| GET | `/api/quiz` | 取得測驗題目 |
| POST | `/api/quiz/submit` | 提交答案並計分 |

## 推送至 GitHub

1. 在 GitHub 建立新的 Repository，例如 `hakka-scenario-practice`。
2. 在專案根目錄執行：

```bash
git init
git add .
git commit -m "Initial commit: Hakka scenario practice website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hakka-scenario-practice.git
git push -u origin main
```

3. 將 `YOUR_USERNAME` 換成自己的 GitHub 使用者名稱。
4. 請勿提交 `.env` 或任何密鑰；`.gitignore` 已排除 `.env` 與 `node_modules`。

## 部署至 Render Web Service

1. 登入 [Render](https://render.com/)。
2. 點選 **New + → Web Service**。
3. 連結 GitHub 帳號並選擇剛建立的 Repository。
4. 設定以下欄位：

| 欄位 | 設定 |
|---|---|
| Name | `hakka-scenario-practice` 或自訂名稱 |
| Runtime | Node |
| Branch | `main` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free 或符合需求的方案 |

5. 若有需要，在 Environment 設定 `NODE_ENV=production`。`PORT` 由 Render 自動設定，請勿將它固定為 3000。
6. 點選 **Create Web Service**，等待建置與部署完成。
7. Render 會提供 `https://你的服務名稱.onrender.com` 網址，開啟即可測試。
8. 可透過 `https://你的服務名稱.onrender.com/api/health` 確認 API 回應 `{ "status": "ok" }`。

## Render 部署注意事項

- 伺服器使用 `app.listen(PORT, "0.0.0.0")`，並以 `process.env.PORT` 動態取得埠號，符合 Render Web Service 的監聽要求。
- 推送到 GitHub 的 `main` 分支後，Render 可依設定自動重新部署。
- 免費方案可能在閒置後休眠，首次開啟會需要等待服務喚醒。
- 此示範版資料存在 Node.js 記憶體，服務休眠、重啟或重新部署時資料可能消失。
- Tailwind CSS 透過 CDN 載入；正式上線可改為 Tailwind CLI 編譯，提升效能並避免依賴 CDN。
- Web Speech API 需要瀏覽器支援與麥克風授權，且部分瀏覽器只在 HTTPS 或 localhost 環境開放。Render 網站提供 HTTPS。
