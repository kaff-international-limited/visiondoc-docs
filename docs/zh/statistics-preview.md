<p class="kicker">功能預覽</p>

# 圖表報告統計與 AI 用量提醒

> **功能預覽** · 以下功能適用於開發版本。可手動建立圖表，AI 選項則視乎工作區設定。

## 建立並核對圖表

可先試算文件數量，再計算發票總額。在 **圖表報告 → Statistics** 按 **Add view**。可直接填寫提示詞區域下方的設定。如自動設定失敗，按 **Use manual settings** 改用手動設定。

| 設定 | 按類型計算文件數量 | 按供應商合計發票金額 |
|---|---|---|
| **View Name**（名稱） | 各類文件數量 | 各供應商發票總額 |
| **Visibility**（可見範圍） | Personal (Only me) | Personal (Only me) |
| **Chart Type**（圖表類型） | Pie 圓形圖 | Bar 棒形圖 |
| **Extraction Schema**（擷取結構） | All schemas | 公司的發票擷取結構 |
| **Dimension**（分組欄位） | `document_type` | 供應商欄位 |
| **Metric**（計算方式） | Document Count | Sum of Field (2D) |
| **Metric Field**（數值欄位） | 毋須選擇 | 儲存發票總額的數字欄位 |

1. 按表格選擇其中一組設定。第二個例子須先確認款項的幣別一致。如需收窄範圍，可填寫 **Filter Field**（欄位）、**Condition**（條件）及 **Value**（值）。
2. 按 **Create view**，核對 **Matched documents** 的數量是否符合預期。如沒有數值，請移除篩選條件，再確認來源欄位是否有數字。
3. 用 **Edit view** 修改設定，按 **Update view** 儲存。只在希望整個工作區都看到圖表時選擇 **Public (Show to all)**。建立者或管理員可修改或刪除圖表。

## 就圖表提問

如已啟用 AI，可選擇 **AI Prompt Configure**，描述想要的圖表並按 **Generate**。儲存前先核對建議的分組欄位、計算方式及篩選條件。按 **Summarize** 取得摘要，亦可就所選圖表追問。手動設定圖表不會耗用 AI Token。

## 收到用量提醒時

設有 AI Token 上限的工作區，當公司用量達到 **50%** 及 **70%** 時，使用中的帳戶可能會收到電郵通知。每個用量週期就同一門檻只會提醒一次。可到 [AI Token 使用量](ai-usage.md)分辨個人及公司用量，或請管理員核對配額。
