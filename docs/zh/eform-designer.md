<p class="kicker">工作流程 · Beta</p>

# 電子表單設計器 <span class="badge-beta">Beta</span>

<div class="beta-note">
  <strong>Beta 功能說明 — VisionDoc 提供兩種表單工具：</strong>
  <strong>電子表單設計器（E-Form Designer · Beta）</strong>（位於 <code>工作流程 → 設計電子表格 / E-Form Designer</code>）適合快速建立單頁公開問卷或外部收件表，透過分享連結或電郵邀請外部人士免登入填寫，並下載 CSV／Excel 回應。
  如果你需要多頁視覺化排版、上載現有 PDF／DOCX 參考文件由 AI 產生可編輯表單、公式計算、明細表、收據 AI 自動填表、手寫簽名或綁定審批流程，請使用 <a href="eform-engine.html"><strong>eForm Engine 電子表單引擎（Beta）</strong></a>。
</div>

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/17-eform-designer.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/17-eform-designer.mp4?v=20261116"></video>
  <figcaption>觀看快速分享表單短片。如需多頁視覺化表單引擎，請參閱 <a href="eform-engine.html">eForm Engine (Beta)</a>。</figcaption>
</figure>

**電子表單設計器** 用來快速建立無程式碼問卷或收集表，並分享連結予外部或內部填寫。頁面標題是 **表單設計器**，副標題為 **以即時預覽建立無程式碼表單**。

<figure class="shot">
  <img src="assets/eform-designer.png" alt="表單設計器，包含 AI 生成表單、新增表單及已存表單清單">
  <figcaption>上方為 AI 生成與新增表單，下方列出已儲存的表單。</figcaption>
</figure>

## 完整操作流程

1. **AI 一句話生成或手動加題** — 在 **AI 生成表單** 輸入一句描述（例如：*客戶滿意度調查，包含姓名、電郵、評分（1–5）與意見*）並按 **用 AI 生成**，或直接在 **新增表單** 手動新增欄位。
2. **即時預覽與建立** — 在 **即時預覽** 檢查題目、類型與 **必填** 設定，無誤後按 **建立表單**。
3. **建立分享連結或 AI 起草邀請信** — 在下方 **表單** 清單按 **建立分享連結**，即可複製公開連結，或輸入收件人電郵並按 **用 AI 起草** 自動撰寫邀請內容後按 **寄出邀請**（收件人無需 VisionDoc 帳戶即可填表）。
4. **查看回應與匯出** — 按 **查看回應** 檢視每位填表人、提交時間與答案，並可按 **下載 CSV / Excel** 匯出整理。

## 新增表單欄位說明

| 欄位 | 用途 |
|---|---|
| **鍵（Key）** | 表單唯一識別碼，例如 `contract_review_v1` |
| **表單名稱** | 填表人看到的標題，例如 `AP payment voucher` |
| **說明** | 選填補充說明 |
| **欄位標籤** | 題目名稱，例如 `Invoice no.` |
| **類型** | 支援 `text`（單行文字）、`textarea`（多行備註）、`number`（數字）、`date`（日期）、`select`（下拉選單，以逗號分隔選項如 `HKD, USD, EUR`）、`checkbox`（是／否）及 `image`（圖片） |
| **必填** | 勾選後該題不可留空 |
| **↑ ↓ / ✕ / 新增欄位** | 調整題目順序、刪除單題或增加新題目 |
| **建立表單** | 儲存表單（必須填寫鍵、表單名稱及最少一題） |

## 已存表單操作按鈕

| 按鈕 | 功能 |
|---|---|
| **✕** | 刪除表單（若已有填表回應，系統會作二次確認提示） |
| **建立分享連結** | 產生公開填表網址，並展開 **電郵邀請**（支援收件人電郵、主旨、**用 AI 起草** 及 **寄出邀請**） |
| **查看回應** | 查閱所有回應記錄並提供 **下載 CSV / Excel** |
