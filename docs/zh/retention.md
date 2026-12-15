<p class="kicker">檔案治理</p>

# 記錄保留

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/25-retention.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/25-retention.mp4?v=20261116"></video>
  <figcaption>觀看短片（英文旁白及字幕）</figcaption>
</figure>

<figure class="shot">
  <img src="assets/settings.png" alt="設定頁面中的記錄保留與法律保留">
  <figcaption>「記錄保留與法律保留」已於 VisionDoc 工作區啟用，位於「設定」內。</figcaption>
</figure>

**記錄保留（Retention）** 用來管理文件在公司內須保存多久才可標記或清理銷毀，並透過 **法律保留（Legal Hold）** 保護涉及爭議或審計的檔案免被刪除。此功能已於 VisionDoc 工作區啟用，分為「文件庫個別檔案／資料夾設定」及「設定頁全公司政策」兩層運作。

## 1. 在文件庫設定或接受「保留期限（Keep period）」

在 **文件庫（Drive）** 對任何檔案或資料夾按右鍵（或開啟檔案右側預覽抽屜），點選 **保留期限（Keep period）**：

| 項目／選項 | 說明 |
|---|---|
| **來源（Source）** | 顯示目前生效規則來自：`此檔案`、`資料夾`、`敏感度分類`、`全公司政策`、`AI 建議（未接受）` 或 `無` |
| **到期日（Expires）** | 計算出的到期日期或 `無`（若受法律保留保護，會同時標示 **`on hold`**） |
| **繼承（Inherit）** | 跟隨上層資料夾預設值或全公司保留政策 |
| **保留 N 日（Keep for N days）** | 指定保存天數（例如報價單設 `365` 日、稅務發票設 `2555` 日即七年） |
| **保留至指定日期（Keep until date）** | 保存至你揀選的特定日曆日期 |
| **永久保留（Keep permanently）** | 永不到期 |

當系統辨識文件後，AI 可按文件性質提出 **AI 保留期建議**。請放心：**未經人工確認的 AI 建議絕不會自動銷毀檔案**，必須由管理員按 **接受建議（Accept suggestion）** 或 **儲存保留期限** 後才會正式生效。

## 2. 全公司保留政策、法律保留與到期清理

進入 **設定 → 記錄保留與法律保留（Retention & Legal Hold）**：

- **AI 保留期提示詞** — 自訂 AI 評估保存天數的指引（留空則使用系統內建標準，例如稅務單據 7 年、KYC 文件 5 年）。
- **保留政策（Retention policies）** — 設定規則名稱、保留天數、到期動作（**dispose 銷毀** 或 **flag 僅標記保留**）及適用範圍（全部文件或按敏感度分類）。
- **法律保留（Legal holds）** — 輸入案件名稱、原因及涵蓋的 Job IDs 並按 **啟用保留（Place hold）**。處於 `active` 法律保留下的檔案均標示為 `on hold`，任何到期清理都會自動跳過，直至按 **解除（Release）** 為止。
- **保留預覽與執行到期清理（Run disposal sweep）** — 先在預覽核對有效、已到期、法律保留中及可清理的檔案數量；按 **執行到期清理** 確認後會永久刪除符合銷毀條件的記錄與底層檔案（不可復原）。
