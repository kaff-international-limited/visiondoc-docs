<p class="kicker">工作區</p>

# 規則與觸發條件

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/03-rules-and-triggers-poster.png" src="../assets/tutorials-2026-12/03-rules-and-triggers.mp4"></video>
  <figcaption>觀看實機操作短片（含滑鼠移動示範）：在文件庫右鍵點選資料夾建立「觸發規則（Triggering Rule）」並以 AI 起草提醒電郵，以及設定「上傳自動歸檔規則」與動態資料夾變數。</figcaption>
</figure>

左側選單 **工作區 → 規則（Rules）** 集中管理兩大類自動化規則：

1. **上傳規則（Uploading Rules — 自動歸檔與到件處理）** — 每當新文件上傳或匯入時按優先順序執行，自動移動歸檔至動態子資料夾、建立資料夾結構、改名、打標籤、寄通知或隔離高風險檔案。
2. **觸發規則（Triggering Rules — 資料夾／檔案觸發與排程提醒）** — 監察指定資料夾或單一檔案；當有新檔案移入、擷取結構變更，或擷取出的到期日／金額符合條件時，自動寄出 **品牌化 HTML 提醒電郵**、催簽提醒或移至垃圾桶。

你可在 **規則** 頁面頂部透過篩選選單切換 **全部規則類型（All rule types）**、**Uploading Rule** 與 **Triggering Rule**，或按 **啟用／停用**、條件及動作快速篩選。

---

## 流程一：上傳與自動歸檔規則（Uploading Rules）

<figure class="shot">
  <img src="assets/rules.png" alt="規則編輯畫面，顯示可用動態欄位變數、AI 生成規則輸入框、配對條件及自動歸檔動作">
  <figcaption>建立上傳規則：可使用 AI 自然語言生成，或插入動態檔名／擷取欄位路徑。</figcaption>
</figure>

### 設定步驟

1. 開啟 **工作區 → 規則**，按右上角 **新增規則（New rule）**。
2. *(可選)* 在 **✨ 描述規則讓 AI 建立** 輸入句子（例如：*將所有新上傳的 PDF 發票按年月歸檔至 Home/Invoice 並加上 #ap 標籤*），由 AI 自動填好條件與動作。
3. 設定配對 **條件**（支援文件類型 `document_type`、檔名 `file_name`、來源資料夾 `source_folder`、內容關鍵字 `content_keyword`、敏感度 `sensitivity`、PII 類別、風險分數或檔案大小）。
4. 新增一項或多項 **動作**：

| 動作 | 實際效果 |
|---|---|
| **移至資料夾（Move to folder）** | 自動將文件歸檔至指定路徑。**第一條 `Move to folder` 為正式歸檔位置；若加入第二條或更多 `Move to folder`，系統會將額外副本複製至那些資料夾** |
| **建立資料夾（Create folder）** | 自動建立空白子資料夾（例如合約階段資料夾），不複製檔案 |
| **重新命名（Rename）** | 以擷取欄位變數重新命名檔案，例如 `{company_name}_{invoice_no}_{date}` |
| **標籤（Tag）** | 為檔案加上可搜尋的 `#標籤` |
| **發送電郵（Send email）** | 即時發送提示電郵至指定信箱 |
| **隔離（Quarantine）** | 將高風險文件送入隔離區待人工覆核 |

### 使用檔名日期或擷取欄位建立動態子資料夾

展開編輯器上方的 **可使用的欄位（Fields you can use）** 即可一鍵插入動態路徑：

- **按上傳檔名建立子資料夾**：
  - `{file_name}` — 不含副檔名的檔名（如 `Invoice_20261215`）
  - `{filename_date:yyyy}` — 年份（`2026`）
  - `{filename_date:yyyyMM}` — 年＋月（`202612`）
  - `{filename_date:yyyyMMdd}` — 年＋月＋日（`20261215`）
- **按擷取欄位建立子資料夾**：插入任何擷取結構欄位（如 `{client_name}`、`{contract_number}`），或套用 **合約資料夾結構（Contract folder structure）** 範本，自動歸檔至 `{contract_number}/0. Preliminary Information` 並一併建立其餘階段子資料夾。

按 **儲存** 後即對新上傳檔案生效；如需套用至文件庫內現有檔案，可按右上角 **套用至現有檔案（Run over existing）**。

---

## 流程二：觸發規則（Triggering Rules — 資料夾／檔案觸發）

**觸發規則** 綁定特定資料夾或單一文件，最適合用於「新發票入夾通知會計覆核」、「合約到期前 30 日自動發信提醒」或「定期清理臨時資料夾」。

<figure class="shot">
  <img src="assets/trigger-rule.png" alt="針對 Home/Invoice 資料夾開啟的觸發規則編輯器，顯示觸發條件、電郵提醒動作、收件人群組／職稱／用戶及提醒內容">
  <figcaption>由文件庫右鍵開啟、綁定 Home/Invoice 資料夾的觸發規則編輯器。</figcaption>
</figure>

### 完整設定流程

1. 進入 **文件庫（Drive）**，在目標資料夾（例如 `Invoice`）或單一檔案上 **按滑鼠右鍵**，點選 **觸發（Trigger）**。系統會跳轉至 **規則** 頁面並自動鎖定該資料夾或檔案。
2. 輸入 **規則名稱**，並選擇 **觸發條件（Condition）**：
   - **檔案上傳或移入資料夾（File uploaded or moved into folder）** — 每當有檔案進入該資料夾即觸發。
   - **擷取結構變更（Extraction schema changes）** — 文件套用的擷取結構改變時觸發。
   - **擷取欄位數值（Extracted field value）** — 自動列出該目標適用的擷取結構及欄位：
     - *日期欄位*（如到期日、付款日）：支援 **距離今日天數（Days from today）**（例如輸入 `-30` 代表到期前 30 日）。
     - *金額／數字欄位*：**大於**、**等於** 或 **小於**。
     - *文字／選項欄位*：**完全相符**、**相似文字**、**包含選項** 或 **選項變更**。
3. 選擇 **執行動作（Action）**：
   - **電郵提醒（Email reminder）** — 向指定對象寄出 **VisionDoc 品牌化 HTML 電郵**。
   - **提醒上傳者電子簽署（Remind uploader to e-sign）** — 提醒上傳同事完成簽署。
   - **移至垃圾桶（Move to Rubbish Bin）** — 自動將符合條件的過期或臨時檔案移至垃圾桶。
4. **揀選收件人與 AI 起草提醒內容** *(適用於電郵提醒)*：
   - 可同時揀選多位 **指定用戶（Users）**、**部門群組（Groups）** 及 **職稱（Titles）**。
   - 使用 **AI 起草提醒（AI Draft Reminder）** — 輸入簡短提示即可由 AI 自動撰寫得體清晰的提醒正文，亦可自行修改文字。
   - 設定 **發送頻率與生效期間**：可選只發 **一次（Once）** 或定期重複發送、設定最多發送次數上限（Max times）及開始／結束生效時間。
5. 按 **儲存**。儲存後該觸發規則會列於 **規則** 主頁（可揀選 **Triggering Rule** 篩選查閱、暫停、修改或刪除）。

> **一鍵「不要再通知我」電郵靜音：** 系統寄出的每封提醒電郵底部均附有加密簽章按鈕 **「不要再通知我 · Mute notifications」**，收件人在電郵內按一下即可免登入靜音（或隨時一鍵恢復）提醒通知。

---

## 流程 3：識別規則（Identifier rules）與共用命名計數器

- **識別規則（Identifier rules，`/settings/identifier-rules`）** — 文件入庫時按優先順序（**First-match，命中第一條即停止**）比對 **已有標籤（Existing tag）**、**OCR 內文包含（Content contains）** 或 **AI 描述判斷（AI description）**，自動為文件加上標準化識別標籤（固定字串如 `invoice_hongtu`，或提取欄位範本如 `IN-{invoice_number}`）。若同時於 **設定 → 實體檔案（Records）** 開啟 **Number by tag**，該標籤會直接決定文件套用哪一條獨立流水號序列。
- **共用命名計數器（Shared Named Counters）** — **規則** 與 **E-Expense 電子報銷** 共用命名自動編號計數器，確保自動化歸檔與審批表單的編號連貫不重複。
