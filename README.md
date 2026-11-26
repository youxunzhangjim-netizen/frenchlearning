# Atelier de français — v11

法語學習網站，繁體中文／English，可選擇西班牙文對照。
版本 11.0.0 · 2026-11-26 · 98 個單元 · 3020 筆獨立詞句。

## 本版更新

- 0–20 每個數字、21–100 依大小完整排列；百、千、百萬、十億、序數及概數。
- 加減乘除、等式與比較、小數、分數、百分比、次方、平方根及運算順序。
- 十二個月份、七個星期名稱、四季、年份、日期、期間、頻率及 an／année。
- 常見節日，以及住宅、公共服務、交通、職場、醫療、自然景觀與地理地點。
- 新增 14 個單元；每個新增單元均有聽力、閱讀、單字、文法及句子翻譯練習。
- 完整的主題速查入口；詞條沿用穩定識別碼，既有收藏與學習紀錄保留。
- 聽力素材不顯示逐字稿或正解；交卷後才開放答案、解析與答案音訊。

## 網站放在哪裡

網站檔案在 `dist/`。此檔案包含教材、程式及實際音訊，可部署為靜態網站。
語音為合成語音；授權與來源見 `dist/ATTRIBUTIONS.txt`。
完整考試題庫沿用既有 100 套 A0–B2 模擬題；新增單元測驗不是額外官方模擬考卷。

## 第一次上傳 GitHub

1. 解壓縮本檔，打開內層 `FrenchLearning_Atelier_v11` 資料夾。
2. 如果儲存庫仍為空，使用 GitHub Desktop 的「Add an Existing Repository」，或在此資料夾啟用 Git 後上傳。
3. Git 命令範例（Git 已安裝，且目前儲存庫為空）：

```bash
git init
git add .
git commit -m "Publish French learning v11"
git branch -M main
git remote add origin https://github.com/youxunzhangjim-netizen/frenchlearning.git
git push -u origin main
```

如果 GitHub 已有檔案，先 clone／pull 現有儲存庫，再把本版檔案複製進去並提交。
不要對已有歷史的儲存庫使用強制推送，也不要另建一層 dist/dist。
若 Git 要求登入，使用 GitHub 的瀏覽器登入流程；不要把密碼或 Token 寫進網站。

## Cloudflare Pages

- 連接既有 `frenchlearning` GitHub 儲存庫。
- Project name：`frenchlearning-atelier`（以實際可用名稱為準）。
- Production branch：`main`。
- Framework preset：`None`。
- Build command：`exit 0`；若介面允許空白也可留空。
- Build output directory：`dist`。

預定網址 https://frenchlearning-atelier.pages.dev 尚未由本檔建立或部署。
`index.html` 的 canonical、`robots.txt` 及 `sitemap.xml` 已預填此名稱；
若最後使用不同網址，請同步改成你的實際網址。這不影響課程的相對路徑連結。
連接成功後，後續推送至 main 會由 Pages 重新部署；請確認部署狀態成功再開啟網站。

## 已有 v10 的更新方式

可改下載較小的 v10→v11 更新包，將內層全部檔案覆蓋到現有儲存庫根目錄。
它只包含變更檔案與新增音訊，必須保留 v10 原有的 dist/assets/audio/ 其他檔案。

```bash
git pull
git add .
git commit -m "Expand French numbers dates holidays and places"
git push
```

若 pull 出現衝突，先處理衝突；不要刪除遠端歷史。
本機 ZIP 和解壓縮副本在 GitHub 與網站都驗證成功後可自行移除。
以後小幅改字可直接使用 GitHub 網頁或 github.dev；音訊與大量檔案更新適合 Git 客戶端。

## 進度與網址

收藏、筆記、作答與計時紀錄存於目前瀏覽器的網站資料，不是共用學員資料庫。
同網址更新保留原來的紀錄；換網址或裝置前先「匯出進度」，再於新網站匯入。
多人共用同一瀏覽器設定檔會共用該份紀錄。口說錄音需另行下載。
本網站不會自動以官方標準批改口說／寫作；選擇題分數也不能換算成正式考試分數。

## 修改內容

- 課程與單元測驗：`dist/data/A0.json` 至 `C2.json`。
- 目錄、主題入口與音訊格式：`dist/data/catalog.json`。
- 文法速查：`dist/data/references.json`；動詞表：`dist/data/verbs.json`。
- 功能：`dist/app.js`；教學排序：`dist/learning-order.js`。
- 版面與顏色：`dist/styles.css`；共用介面翻譯：`dist/i18n.json`。

改詞句時請保留既有 `id`，並同步更新例句、翻譯和對應音訊。
顯示文字與朗讀文字分開：音訊使用 say／exampleSay 等欄位，避免把數字、符號及拼寫重複念出。
新增或移動詞條時，需同步更新 catalog 的 entryLevels、units、topics 與統計。
更新程式後需同步提升 index.html 與 app.js 的版本查詢字串，避免舊瀏覽器快取。
