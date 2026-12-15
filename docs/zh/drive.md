<p class="kicker">文件庫</p>

# 文件庫

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/04-drive.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/04-drive.mp4?v=20261116"></video>
  <figcaption>觀看文件庫總覽短片（英文旁白及字幕）</figcaption>
</figure>

**文件庫（Drive）** 是公司集中存放、分類、預覽及協作編輯檔案的地方。進入後預設開啟 **Home**，內建 **Invoice**、**Quotation**、**Sales Order** 及 **垃圾桶（Rubbish Bin）**。

<figure class="shot">
  <img src="assets/drive.png" alt="文件庫 Home 畫面，顯示左側資料夾樹及頂部操作按鈕">
  <figcaption>文件庫左側為資料夾樹，頂部為檢視、欄位與上傳工具列。</figcaption>
</figure>

## 頂部工具列

| 按鈕 | 功能說明 |
|---|---|
| **放大鏡** | [篩選](drive-filter.md) 目前資料夾內的檔案 |
| **清單／格狀檢視 與 修改欄位** | 切換檢視模式，並將擷取欄位加為表格列 — 詳見 [清單、格狀與自訂欄位](drive-view.md) |
| **類型** | 排序檔案 — 詳見 [類型](drive-sort.md) |
| **貼上** | 貼上已複製或剪下的檔案 — 詳見 [貼上](drive-paste.md) |
| **新增資料夾** | 在 `Invoice`、`Quotation` 或 `Sales Order` 內建立子資料夾 |
| **報表** | 檢視該資料夾的統計報表 — 詳見 [報表](drive-reports.md) |
| **交件連結** | 建立免登入上傳連結供外部交件 — 詳見 [交件連結](drive-dropoff.md) 及 [分享管理](share-management.md) |
| **上傳資料夾 / 上傳文件** | 批次匯入資料夾或單據 — 詳見 [上傳資料夾](drive-upload-folder.md) 及 [上傳文件](drive-upload.md) |

## 選取檔案與右鍵選單重點功能

勾選一個或多個項目，或在資料夾／檔案上 **按滑鼠右鍵** 即可執行：

- **查看詳細資料與擷取準確度 %** — 雙擊檔案開啟右側預覽抽屜（支援可搜尋 PDF 文字、縮放旋轉、**請求電子簽署**、**轉換為 Office 文件**、**權限** 及 **保留期限**），再按 **查看詳細資料** 檢視帶有 **[擷取準確度 % 徽章](drive-view.md)** 的擷取欄位、版本紀錄、流程、稽核及對外分享。
- **線上編輯（Edit online）** — 直接於瀏覽器分頁協作編輯 Word、Excel 及 PowerPoint 檔案並自動累計版本 — 詳見 **[線上編輯 Office 文件](drive-online-editing.md)**。
- **觸發（Trigger）** *(管理員)* — 在任何資料夾或檔案按右鍵選 **觸發**，即可為其建立排程 **[觸發規則（Triggering Rule）](rules.md)**（例如新單據入夾通知或到期前 AI 起草品牌化提醒電郵）。
- **保留期限（Keep period）** *(管理員)* — 設定該檔案／資料夾的保存期或接受 AI 保存期建議 — 詳見 **[記錄保留](retention.md)**。
- **複製 / 移動至… / 重新命名 / 用 AI 重新命名** — 同時選取兩份或以上已辨識檔案時，可使用 **用 AI 重新命名** 預覽建議檔名。
- **下載 / 匯出（CSV 及 Excel）** — 下載檔案（自動套用公司的 [浮水印](watermark.md) 與 [PII 與角色遮蔽](pii.md) 規則），或將已擷取欄位匯出為試算表。
- **就這些詢問（Ask about these）** — 將所選檔案直接送入右下角 **詢問（Ask）** 助手進行問答分析。
