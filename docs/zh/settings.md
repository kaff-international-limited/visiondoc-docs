<p class="kicker">工作區</p>

# 設定

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/24-settings.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/24-settings.mp4?v=20261116"></video>
  <figcaption>觀看短片（英文旁白及字幕）</figcaption>
</figure>

**設定（Settings）** 供管理員配置公司工作區語言、通知偏好、檔案編號、擷取欄位結構、資料保護政策及記錄保留。

<figure class="shot">
  <img src="assets/settings.png" alt="設定主頁，包含一般、通知、記錄、遮蔽、浮水印與保留等設定卡">
  <figcaption>公司工作區設定總覽。</figcaption>
</figure>

| 設定分區 | 用途說明 |
|---|---|
| **一般（General）** | 公司顯示名稱、預設語言及工作區基本預設值 |
| **通知（Notifications）** | 警示收件人及品牌化電郵發送設定 |
| **檔案記錄（Records）** | 為新檔案自動編配流水號、產生條碼／QR／Data Matrix 標籤及記錄實體存放位置 |
| **PII 與角色遮蔽** | 自動偵測個人敏感資料及設定各角色的欄位遮蔽規則 — 詳見 [PII 與角色遮蔽](pii.md) |
| **浮水印（Watermark）** | 檔案外發或安全匯出時加上可見或隱藏追蹤浮水印 — 詳見 [浮水印教學與樣本](watermark.md) |
| **記錄保留與法律保留（Retention & Legal Hold）** | 保存期政策、AI 保存期建議、法律保留及到期清理 — 詳見 [記錄保留](retention.md) |
| **擷取結構（Extraction schemas）** | 設定各類單據要辨識擷取的欄位（同時支援 [文件庫自訂欄位與準確度 % 徽章](drive-view.md)、[eForm Engine (Beta)](eform-engine.md) 及 [規則與觸發條件](rules.md)） |
| **匯入 API（Ingest API）** | 管理自動化系統匯入文件所需的 API 金鑰與端點（`/settings/ingest-api`） |
| **AI 模型與用量** | 模型設定及儲存／AI 統計（各功能 Token 分佈圓餅圖請見 [AI Token 使用量](ai-usage.md)） |

## 品牌化通知電郵與一鍵「不要再通知我」靜音按鈕

當流程推進至待批步驟、流程逾期未批、發送電子簽署邀請，或觸發 [觸發規則](rules.md) 時，VisionDoc 會自動寄出品牌化 HTML 通知電郵。

每封非安全類通知電郵底部均附有加密簽章按鈕：**「不要再通知我 · Mute notifications」**。

- 收件人直接在電郵內點擊 **「不要再通知我 · Mute notifications」**，即可即時為該電郵地址靜音日後的流程及提醒通知，**全程無需登入帳戶**。
- 靜音確認頁面同時提供一鍵 **「恢復通知（Unmute / Re-enable notifications）」** 按鈕，隨時可重新開啟通知。
- **登入驗證、重設密碼及一次性驗證碼（OTP）等安全電郵絕不會被靜音**，確保帳戶安全與外部驗證不受影響。

## 修改及驗證設定注意事項

1. 修改前請確認當前所在公司工作區，且帳戶具備 **編輯設定**（`settings:edit`）權限。
2. 修改後按該分區的 **儲存（Save）** 並確認出現成功提示。
3. 驗證權限或遮蔽效果時，請使用受影響的一般角色帳戶測試（管理員帳戶預設豁免檔案 ACL 與角色遮蔽）；所有政策變更均可於 **[稽核記錄](audit.md)** 查核。
