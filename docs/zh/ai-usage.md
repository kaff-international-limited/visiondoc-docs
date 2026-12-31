<p class="kicker">總覽 · 圖表報告</p>

# AI Token 使用量

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/05-ai-usage-and-drive-poster.png" src="../assets/tutorials-2026-12/05-ai-usage-and-drive.mp4"></video>
  <figcaption>觀看實機操作短片（含滑鼠移動示範）：由圖表報告進入「使用量」檢視個人與平台 AI Token 分佈，並到文件庫修改自訂欄位與檢視欄位擷取準確度 % 徽章。</figcaption>
</figure>

**AI Token 使用量（Usage）** 讓你清楚掌握工作區各項 AI 功能的 Token 消耗比例，並按功能類型、日期、目標文件及使用者查閱每次 AI 請求明細。

在 **圖表報告（Dashboard）** 找到 **Estimated AI Token Used（預估已使用 AI Token）**，按 **查看使用量（View usage）** 即可開啟（或直接前往 `/usage`）。

<figure class="shot">
  <img src="assets/ai-usage.png" alt="使用量頁面，顯示個人使用量與平台使用量分頁、Token 摘要卡、各 AI 應用類型分佈及最近使用紀錄篩選">
  <figcaption>使用量頁面提供輸入／輸出 Token 統計、各 AI 應用類型分佈圖及最近使用紀錄。</figcaption>
</figure>

## 個人使用量 vs 平台使用量

- **個人使用量（Personal Usage）** — 顯示你本人帳戶發起的 AI 請求與 Token 分佈，所有已登入用戶均可查閱。
- **平台使用量（Platform Usage）** — 查看公司整體用量及各成員發出的請求。此分頁需要[查看平台 AI 使用量](permissions.md)（`usage:view_platform`）權限。

## Token 摘要與各應用類型圓餅圖

頂部三張摘要卡分別顯示：

| 指標 | 統計內容 |
|---|---|
| **總 Token 數 / 預估已用 Token** | 輸入＋輸出 Token 總和（如方案設有配額會一併顯示上限）及總 AI 請求次數 |
| **輸入 Token（Input Token）** | 傳送至模型的提示詞及文件內容上下文 Token |
| **總輸出 Token（Total Output Token）** | AI 回覆、OCR 辨識文字、結構化擷取欄位及自動起草的表單／規則內容 |

下方 **各 AI 應用類型 Token 分佈** 以互動圓餅圖及圖例拆解各模組消耗：

- **AskAI** — 右下角 **詢問（Ask）** 助手對話與文件摘要
- **AI OCR** — 文件辨識、欄位擷取及重新擷取
- **AI Voice Analysis** — 會議與錄音轉錄分析
- **eForm** — [eForm Engine (Beta)](eform-engine.md) 參考文件生成表單及單據 AI 自動填表
- **Workflow** — [流程設計器 (Beta)](workflow-designer.md) 內的流程設計助手
- **Rule** — [規則與觸發條件](rules.md) 內的自然語言建立規則及 AI 起草提醒電郵
- **Role Masking** 與 **Sales Pitch** — AI 輔助角色遮蔽及簡報生成

將滑鼠移至圓餅圖區塊可檢視準確佔比；**點擊任一區塊或圖例** 即可將下方 **最近使用紀錄** 即時篩選為該單一應用類型。按 **顯示全部類型** 或 **清除篩選** 可還原完整清單。

## 篩選最近使用紀錄

在 **最近使用紀錄（Recent Usage）** 可組合以下條件精確查找：

- **按使用類型篩選**（全部類型或指定 AI 功能）
- **開始日期** 與 **結束日期**
- **套用對象**（輸入檔案、表單或流程名稱關鍵字）
- **使用者** *(於「平台使用量」檢視)* — 篩選特定同事的 AI 使用明細

**功能預覽** · [統計圖表與 AI 用量提醒](statistics-preview.md)
