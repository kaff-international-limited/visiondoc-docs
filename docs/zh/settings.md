<p class="kicker">工作區</p>

# 設定

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/24-settings.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/24-settings.mp4?v=20261116"></video>
  <figcaption>觀看短片（英文旁白及字幕）</figcaption>
</figure>

**設定（Settings）** 供管理員配置公司工作區語言、實體檔案編號、資料防護政策、保留期與法律封存、提取欄位、帳單用量及自動化匯入 API。

<figure class="shot">
  <img src="assets/settings.png" alt="繁體中文設定頁面，顯示工作區、防護及此工作區三大組設定卡片">
  <figcaption>設定頁分為「工作區」、「防護」及「此工作區」三大組卡片。</figcaption>
</figure>

| 分組 | 設定卡片 | 用途說明 |
|---|---|---|
| **工作區** | **一般** | 公司顯示名稱、預設語言、敏感度分級、唯讀支援電郵（`support@visiondoc.ai`）及工作區基本預設值 |
| **工作區** | **實體檔案（Records）** | 為檔案自動編配流水號（前綴、位數、**按標籤分組編號 Number by tag**）、條碼（Code 128／QR／Data Matrix）貼紙、實體存放位置，以及供規則與電子報銷共用的 **命名計數器（Named Counters）** |
| **工作區** | **兌換碼（Redeem code）** | 一次性配額與模組兌換（`/settings/redeem`）— 所有已登入成員均可輸入兌換碼或掃描 QR Code 連結以增加具名用戶席位、儲存容量（GB）或 AI Token 配額 |
| **工作區** | **工作區模組開關** | *(由 Staff 啟用時顯示)* 供工作區管理員自助切換已授權模組 |
| **防護** | **個人資料 (PII)** | 自動偵測敏感個人資料類別及設定誰可查看 — 詳見 [PII 與角色遮蔽](pii.md) |
| **防護** | **浮水印** | 檔案外發或安全匯出時套用可見或隱藏追蹤浮水印 — 詳見 [浮水印教學與樣本](watermark.md) |
| **防護** | **角色遮蔽** | 按角色隱藏指定欄位或文字格式 — 詳見 [PII 與角色遮蔽](pii.md) |
| **防護** | **保留期與法律封存** | 檔案保留政策、AI 保留期建議、法律封存及到期清理 — 詳見 [記錄保留](retention.md) |
| **此工作區** | **提取欄位（Extraction schemas）** | 設定從各類單據提取的結構化欄位（同時支援 [文件庫自訂欄位與準確度 % 徽章](drive-view.md)、[eForm Engine (Beta)](eform-engine.md) 及 [規則與觸發條件](rules.md)） |
| **此工作區** | **使用量 與 帳單與方案** | 檢視工作區儲存／辨識用量、方案與席位（各 AI 應用 Token 圓餅圖請見 [AI Token 使用量](ai-usage.md)） |
| **此工作區** | **自訂角色** | 建立內建角色以外的自訂權限組合 — 詳見 [權限：誰可以做甚麼](permissions.md) |
| **此工作區** | **Ingest API 與 API (Swagger)** | 使用 JWT 自動將文件上載至指定資料夾（`/settings/ingest-api`），以及查閱擷取 API 的互動 Swagger 文件 |

## 品牌化通知電郵與一鍵「不要再通知我」靜音按鈕

在使用 VisionDoc 託管電郵服務的雲端工作區中，**所有用戶預設已自動啟用電郵通知**（統一由 `no-reply@visiondoc.ai` 寄出，符合 SPF／DMARC 驗證）。當流程推進至待批步驟、流程逾期未批、發送電子簽署邀請，或觸發 [觸發規則](rules.md) 時，系統會寄出品牌化 HTML 通知電郵。

每封非安全類通知電郵底部均附有加密簽章按鈕：**「不要再通知我 · Mute notifications」**。

- 收件人在電郵內點擊 **「不要再通知我 · Mute notifications」**，即可即時靜音該電郵地址日後的流程及提醒通知，**無需登入帳戶**。
- 靜音確認頁同時提供一鍵 **「恢復通知（Re-enable notifications）」** 按鈕，隨時可重新開啟通知。
- **登入驗證、忘記密碼重設及一次性驗證碼（OTP）等安全電郵絕不會被靜音。**

## 修改及驗證設定注意事項

1. 修改前請確認當前所在公司工作區，且帳戶具備 **編輯設定**（`settings:edit`）權限。
2. 修改後按該分區的 **儲存（Save）** 並確認出現成功提示。
3. 驗證權限或遮蔽效果時，請以受影響的一般角色帳戶測試（管理員帳戶預設豁免檔案 ACL 與角色遮蔽）；所有政策變更均可於 **[稽核記錄](audit.md)** 查核。
