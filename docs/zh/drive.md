<p class="kicker">文件庫</p>

# 文件庫

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/07-drive-browse-filter-sort-poster.png" src="../assets/tutorials-2026-12/07-drive-browse-filter-sort.mp4"></video>
  <figcaption>觀看最新版文件庫瀏覽、切換檢視與自訂欄位短片</figcaption>
</figure>

**文件庫（Drive）** 是公司集中存放、分類、預覽及協作編輯檔案的地方。進入後預設開啟 **Home**，內建 **Invoice**、**Quotation**、**Sales Order** 及 **垃圾桶（Rubbish Bin）**。

<figure class="shot">
  <img src="assets/drive.png" alt="文件庫繁體中文畫面，顯示左側資料夾樹、頂部修改欄位工具列，以及勾選檔案後的第二排操作列">
  <figcaption>文件庫清單檢視：上方為資料夾工具列（含修改欄位），勾選檔案後會出現第二排檔案操作列。</figcaption>
</figure>

## 頂部工具列

| 按鈕 | 功能說明 |
|---|---|
| **放大鏡** | [篩選](drive-filter.md) 目前資料夾內的檔案名稱 |
| **預設資料夾檢視 / 清單檢視 / 格狀檢視** | 切換清單或卡片檢視並儲存預設偏好 — 詳見 [清單、格狀與自訂欄位](drive-view.md) |
| **修改欄位（Modify Column）** | 將任何擷取結構欄位（以及版本 `Version`、建立者等）直接加為資料夾表格列 — 詳見 [清單、格狀與自訂欄位](drive-view.md) |
| **類型** | 按檔案種類排序 — 詳見 [類型](drive-sort.md) |
| **貼上** | 貼上已複製或剪下的檔案 — 詳見 [貼上](drive-paste.md) |
| **新增資料夾** | 在 `Invoice`、`Quotation` 或 `Sales Order` 內建立子資料夾 |
| **報表** | 建立及匯出該資料夾的擷取欄位報表 — 詳見 [報表](drive-reports.md) |
| **交件連結** | 建立免登入上傳連結供外部交件 — 詳見 [交件連結](drive-dropoff.md) 及 [分享管理](share-management.md) |
| **上傳資料夾 / 上傳文件** | 批次匯入整個資料夾或上傳單據 — 詳見 [上傳資料夾](drive-upload-folder.md) 及 [上傳文件](drive-upload.md) |

## 檔案操作列與右鍵選單重點功能

勾選檔案核取方塊（或在資料夾／檔案上 **按滑鼠右鍵**）即可使用：

| 操作 | 功能說明 |
|---|---|
| **查看詳細資料** | 按兩下檔案再按 **查看詳細資料**，檢查[擷取欄位及準確度](drive-view.md)、版本、稽核及分享。啟用一般工作流程後才會顯示 **工作流程** 分頁。 |
| **線上編輯（Edit online）** | 於獨立瀏覽器分頁協作編輯 `.docx`、`.xlsx` 及 `.pptx` 並自動累計版本 — 詳見 **[線上編輯 Office 文件](drive-online-editing.md)** |
| **轉換為 PDF / 轉換為 Office 文件** | 直接在資料夾內將 Office 檔案轉成 PDF，或將 PDF 轉為可編輯 Office 文件 |
| **觸發（Trigger）** *(管理員，右鍵選單)* | 為該資料夾或檔案建立 **[觸發規則](rules.md)**，排程寄出 AI 起草的品牌化提醒電郵 |
| **保留期限（Keep period）** *(管理員，右鍵選單)* | 設定保存期限或接受 AI 保存期建議 — 詳見 **[記錄保留](retention.md)** |
| **複製 / 移動至… / 貼上** | 在不同資料夾之間複製或搬移檔案 |
| **刪除（Delete）** | 有寫入權限時，選取項目並按 **刪除** 或鍵盤的 Delete 鍵。確認前請核對清單。輸入文字或開啟對話框期間，快捷鍵會停用。系統資料夾受保護。 |
| **重新命名 / 用 AI 重新命名** | 單選可改名；同時選取兩份或以上已辨識檔案時可使用 **用 AI 重新命名** |
| **下載 / 匯出 ▾** | 下載檔案（自動套用 [浮水印](watermark.md) 及 [PII 與角色遮蔽](pii.md)）或匯出擷取欄位為 CSV／Excel |
| **權限 / 重新讀取資料夾 / 詢問這些文件** | 設定資料夾／檔案權限、重新執行整個資料夾的 OCR 擷取，或把所選文件送入右下角 **詢問（Ask）** |

## 操作前先核對檔案

展開預覽上方的[文件安全性](security-centre.md)可驗證已簽署的檔案。選取多份文件可[交由 AI 助手比較](ask.md)。刪除資料夾前請先核對內容，操作會影響裏面的檔案。

**功能預覽** · [文件密碼鎖與虛擬群組](drive-preview.md)
