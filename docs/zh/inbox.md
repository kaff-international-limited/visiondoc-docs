<p class="kicker">工作流程</p>

# 收件匣與寄件匣

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/15-inbox-and-outbox.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/15-inbox-and-outbox.mp4?v=20261116"></video>
  <figcaption>觀看總覽短片（英文旁白及字幕）</figcaption>
</figure>

**收件匣與寄件匣（Inbox & Outbox）** 集中列出所有進行中及已完成的審批工作，方便你在同一處批核待辦項目或追蹤自己提交的申請。

<figure class="shot">
  <img src="assets/inbox.png" alt="收件匣與寄件匣畫面，顯示四個計數分頁、個人與全公司流程切換、欄位搜尋、匯出 CSV 與匯出 Excel，以及待審卡片上的終止按鈕">
  <figcaption>收件匣與寄件匣提供四個快速分頁、個人／全公司檢視切換、匯出 CSV 與 Excel，以及撤回／終止操作。</figcaption>
</figure>

## 審批推進、撤回與終止流程

1. **自動電郵與側欄待辦數字** — 當流程推進至指派給你的角色、個人帳戶、群組或職稱時，左側欄 **收件箱／寄件箱** 旁會顯示待批數字，並自動寄出品牌化 HTML 通知電郵。
2. **切換「我的流程」與「全公司所有流程」** *(管理員)* — 工作區管理員可透過頂部切換掣，在 **個人相關流程（User — my workflows）** 與 **全公司所有流程（Admin — all company workflows）** 之間一鍵切換。
3. **批核與退回（待你處理 Waiting for you）** — 點開待批項目即可檢視附加文件、擷取欄位，或已提交的 [eForm Engine (Beta)](eform-engine.md) 表單答案與 AI 覆核標記，並作出批准或退回決定。
4. **撤回（Withdraw）與終止（Terminate）**：
   - **撤回** — 申請人可在流程完成前撤回自己提交的待審申請（狀態標示為 `Requester withdrew`）。
   - **終止** — 管理員可直接在待審流程卡片上按 **終止（Terminate）**（狀態標示為 `Terminated by admin`）。已撤回或終止的記錄會完整保留於歷史清單供稽核查閱；個人停止的草稿亦可於 `/workflows/trash` 整理。

## 搜尋、篩選與匯出試算表

| 控制項 | 功能 |
|---|---|
| **全部可見 / 待你處理 / 由你提交 / 你已處理** | 頂部四個快速範圍計數卡 |
| **指定欄位搜尋（如 `Last Submitted by` / `Assigned to`）** | 先揀選搜尋欄位再輸入關鍵字精確篩選 |
| **類型 / 狀態 / 建立日期範圍** | 按流程定義、狀態（草稿、待處理、已批准、已拒絕、已退回、已完成、已取消、申請人撤回、管理員終止）及日期範圍篩選 |
| **匯出 CSV 與 匯出 Excel** | 將目前篩選結果下載為 `.csv` 或 `.xlsx` 檔案 |
