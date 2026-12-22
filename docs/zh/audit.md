<p class="kicker">工作區</p>

# 稽核記錄

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/21-audit.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/21-audit.mp4?v=20261116"></video>
  <figcaption>觀看短片（英文旁白及字幕）</figcaption>
</figure>

**稽核記錄（Audit）** 完整保留工作區內不可篡改的操作歷史，涵蓋每一次查閱、移動、欄位修正、下載及權限變更。

<figure class="shot">
  <img src="assets/audit.png" alt="稽核記錄頁面，顯示操作者與事件類型下拉選單、篩選、匯出 CSV 及文件事件列表">
  <figcaption>按「誰（Who）」與「事件（What）」快速篩選，並可隨時匯出 CSV。</figcaption>
</figure>

## 篩選與匯出稽核記錄

| 控制項 | 功能說明 |
|---|---|
| **誰（Who）** | 篩選 **全部人員（All people）**、指定同事帳戶（`姓名 (電郵)`）、`System` 系統自動辨識事件，或外部電子簽署／訪客分享紀錄 |
| **事件（What）** | 篩選 **全部事件（All events）** 或指定動作（例如文件預覽、上傳到件、辨識完成、結構擷取、重新命名、下載、欄位修正或拒絕存取） |
| **篩選（Filter）** | 開啟進階日期與細項篩選條件 |
| **匯出 CSV（Export CSV）** | 將目前符合篩選條件的稽核記錄下載為 CSV 試算表 |

## 查閱權限範圍

- **內建管理員（Admin）** — 可查看及篩選整個公司工作區**所有用戶**的稽核記錄。
- **一般／非管理員用戶** — 僅可查閱**本人**的稽核記錄，系統會自動封鎖篩選或查詢其他同事的紀錄。

## 表格欄位

| 欄位 | 顯示內容 |
|---|---|
| **時間（When）** | 事件發生的日期與時間 |
| **操作者（Who）** | 登入用戶、系統背景程序或外部簽署／訪客識別 |
| **動作（What）** | 記錄的事件類型標籤 |
| **文件（Document）** | 涉及的檔案或資料夾名稱（工作區政策變更則顯示 `—`） |
