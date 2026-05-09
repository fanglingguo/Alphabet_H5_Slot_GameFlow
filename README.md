# Slot Game · Flow Editor

可拖曳編輯的老虎機遊戲流程圖工具，支援：
- 簡易流程 / 詳細表演 兩種檢視模式
- 製作清單（依分頁分組，含進度追蹤）
- 從 Google Sheets 匯入清單
- 流程圖與清單可匯出為 JSON 備份

---

## 部署到 Vercel（推薦給沒有程式背景的使用者）

### Step 1. 註冊 GitHub 帳號
打開 https://github.com 點 Sign up 註冊（用任何 email 都可以）

### Step 2. 建立新的 Repository
1. 登入 GitHub，右上角 + → New repository
2. Repository name 隨意填，例如 `game-flow`
3. 設為 **Public**
4. **不要勾**「Add a README file」（我們已經有了）
5. 點 Create repository

### Step 3. 上傳專案檔案
最簡單的方法是用網頁拖曳：
1. 在剛建好的 repo 頁面點「uploading an existing file」連結
2. 把這份專案的**所有檔案**（除了 node_modules 與 dist）拖進去
3. 下方點 Commit changes

### Step 4. 部署到 Vercel
1. 打開 https://vercel.com，用 GitHub 帳號登入
2. 點 Add New → Project
3. 找到剛剛建立的 `game-flow` repo，點 Import
4. 設定畫面什麼都不用改，直接點 Deploy
5. 等 1-2 分鐘，Vercel 會給你一個網址，例如 `game-flow-xxx.vercel.app`
6. 把這個網址分享給任何人都能直接打開使用

### Step 5. 之後要更新內容怎麼辦
直接在 GitHub 網頁編輯檔案，存檔後 Vercel 會自動重新部署。

---

## 在本機跑（如果想先測試）

需要先安裝 [Node.js](https://nodejs.org)（選 LTS 版本）

```bash
npm install
npm run dev
```

打開瀏覽器到 http://localhost:5173
