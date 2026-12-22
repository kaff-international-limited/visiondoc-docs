<p class="kicker">工作流程</p>

# 啟動流程

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/02-workflow-designer-poster.png" src="../assets/tutorials-2026-12/02-workflow-designer.mp4"></video>
  <figcaption>觀看實機操作短片：已發佈流程如何顯示於「啟動流程」並發起審批</figcaption>
</figure>

**啟動流程（Start Workflow）** 是左側「工作流程」選單的第一項（亦等同圖表報告上的 **流程** 分頁），列出公司目前所有可供發起的審批流程。

<figure class="shot">
  <img src="assets/start-workflow.png" alt="啟動流程頁面，顯示內建電子報銷及多張已發佈自訂審批流程卡片">
  <figcaption>內建 E-Expense 電子報銷與在流程設計器（Beta）發佈的自訂審批流程。</figcaption>
</figure>

## 三種啟動方式與完整流程

視乎管理員在 **[流程設計器 (Beta)](workflow-designer.md)** 的設定，點擊 **啟動流程** 上的卡片會進入以下其中一種流程：

1. **內建 E-Expense（電子報銷）** — 開啟費用報銷表單，填寫報銷明細、附上收據 PDF／相片並提交審批（支援匯出格式整齊的報銷 PDF 及 CSV）。
2. **已綁定 eForm 的已發佈流程** — 直接開啟綁定的 **[eForm Engine (Beta)](eform-engine.md)** 電子表單；當你填妥、手寫簽名並按 **提交** 後，系統會自動啟動該審批流程的第一步。
3. **文件審批型已發佈流程** — 畫面彈出 **啟動流程（Start workflow）** 對話框：
   - 輸入申請標題或備註說明。
   - 從 **文件庫（Drive）** 選取需要送審的檔案（例如 `Home/Quotation` 內的報價單或 `Home/Invoice` 內的發票）。
   - 按 **啟動**。系統即會建立審批記錄，按流程設定分派予指定角色、同事、群組、職稱或外部簽署人，並自動寄出品牌化通知電郵。

提交後可隨時到 **[收件匣與寄件匣](inbox.md)** 追蹤進度或 **撤回（Withdraw）** 待審申請。若管理員在流程設計器將某流程移至 **保留（Reserved）**，該卡片便會暫時從此頁隱藏，直至重新發佈為止。

> **方案範圍：** **Starter** 及 **Advance** 方案工作區預設僅提供內建 **E-Expense 電子報銷** 流程；自訂流程、**流程設計器 (Beta)** 及 **流程商店（Workflow Store，`/workflows/store`）** 僅於 Full Function 或獲啟用的工作區提供。
