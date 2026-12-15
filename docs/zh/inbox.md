<p class="kicker">工作流程</p>

# 收件匣與寄件匣

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/15-inbox-and-outbox.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/15-inbox-and-outbox.mp4?v=20261116"></video>
  <figcaption>觀看總覽短片（英文旁白及字幕）</figcaption>
</figure>

**收件匣與寄件匣（Inbox & Outbox）** 集中列出所有進行中及已完成的審批工作，方便你在同一處處理待批項目或追蹤自己提交的申請。

<figure class="shot">
  <img src="assets/inbox.png" alt="流程收件匣與寄件匣畫面">
  <figcaption>頂部四個計數分頁：全部可見、待你處理、由你提交、你已處理。</figcaption>
</figure>

## 審批推進、撤回與終止流程

1. **自動電郵與側欄提示** — 每當流程推進至指派給你的角色、個人帳戶、所屬群組或職稱，左側欄 **收件匣／寄件匣** 旁會顯示待辦數字，系統同時自動寄出品牌化 HTML 通知電郵（除非該步驟關閉了電郵通知，或你已按電郵底部的一鍵靜音）。
2. **批核與退回（待你處理 Waiting for you）** — 點開項目即可檢視附加文件、擷取欄位，或已提交的 [eForm Engine (Beta)](eform-engine.md) 表單答案與 AI 覆核標記。完成批准或退回後，**待你處理** 數字減一，**你已處理** 加一。
3. **撤回或終止流程（由你提交 Submitted by you）**：
   - **撤回（Withdraw）** — 如發現填錯資料或需修改附件，申請人可在流程完成前對待審項目按 **撤回**。已撤回或停止的申請會保留在已處理紀錄內並標示清楚狀態，方便日後查核。
   - **終止（Terminate）** — 獲授權管理員／審批人可對不再適用的流程執行 **終止**，並寫入稽核狀態標記。
   - **個人垃圾桶（Personal Trash）** — 可於個人流程垃圾桶（`/workflows/trash`）清理個人已停止或草稿項目，不影響公司正式稽核紀錄。

## 搜尋、篩選與匯出

| 控制項 | 功能 |
|---|---|
| **全部可見 / 待你處理 / 由你提交 / 你已處理** | 頂部四個快速檢視範圍 |
| **搜尋框** | 按申請名稱、階段或負責人即時篩選 |
| **類型 / 狀態 / 建立日期範圍** | 按流程類別、狀態（進行中、已批准、已退回、已撤回、已終止）及日期篩選 |
| **匯出 CSV（Export CSV）** | 下載目前篩選清單（電子報銷紀錄亦支援匯出排版 PDF 及 CSV） |
