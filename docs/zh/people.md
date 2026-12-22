<p class="kicker">工作區</p>

# 人員與權限

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/22-people-and-access.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/22-people-and-access.mp4?v=20261116"></video>
  <figcaption>觀看短片（英文旁白及字幕）</figcaption>
</figure>

**人員與權限（People & Access）** 集中管理可登入公司工作區的同事、角色權限、部門 **群組（Groups）**、**職稱（Titles）**、試算表批次匯入匯出，以及個人上傳配額。

<figure class="shot">
  <img src="assets/people.png" alt="人員與權限頁面，顯示人員與自訂角色分頁、群組與職稱卡、匯入／匯出用戶與範本下載，以及每列角色、職稱、群組、Info、配額設定、重設密碼與刪除按鈕">
  <figcaption>統一管理人員、部門群組、職稱、Excel／CSV 批次匯入及個人上傳配額。</figcaption>
</figure>

## 頂部管理與試算表批次匯入

- **人員（People）／群組（Groups）／職稱（Titles）／自訂角色（Custom Roles）** — 透過頁面頂部的統一分頁列，快速切換管理同事帳戶、部門群組、職稱及自訂權限角色。
- **新增部門（Add department）與 新增人員（Add person）** — 右上角可快速新增部門群組或建立單一用戶帳戶。
- **顯示已移除用戶（Show removed users）** — 勾選後可顯示已停用的歷史帳戶，方便查核或按 **還原（Restore）** 重新啟用。
- **下載範本 / 匯入用戶 / 匯出用戶** — 下載標準試算表範本，以 Excel／CSV 一次過批次匯入多位同事，或匯出現有名單。

## 群組（Groups）與職稱（Titles）如何串連流程與觸發提醒

- **群組（GROUPS）** *(部門或團隊，例如 `Finance`、`Operations`、`Sales`)* — 在群組卡新增部門後，於同事列的 **Group** 下拉選單指派所屬部門。
- **職稱（TITLES）** *(職務頭銜，例如 `Dept Head`、`Accountant`)* — 在職稱卡新增職稱後，於同事列的 **Title** 下拉選單指派。
- 設定完成後，**[流程設計器 (Beta)](workflow-designer.md)** 及 **[規則與觸發條件](rules.md)** 均可直接按「群組」或「職稱」分派審批與發送提醒電郵。

## 每列人員操作項目

| 控制項 | 用途說明 |
|---|---|
| **角色（Role）＋ 儲存（Save）** | 指派 `Admin`、`Compliance`、`Uploader` 或自訂角色後按 **Save** 生效 |
| **Title 與 Group 下拉選單** | 指派該同事的職稱與所屬部門群組 |
| **Named（具名席位）** | 控制該帳戶是否佔用可登入的 **Named user** 授權席位 |
| **ⓘ Info** | 檢視該帳戶的實際生效權限（Effective permissions）及更新帳戶電郵／基本資料 |
| **Quota Config（配額設定）** | 設定或調整該用戶的個人上傳容量配額 |
| **Reset password（重設密碼）** | 由管理員發出一次性臨時密碼（自己的那一列不會顯示；更改個人密碼請到 [安全性](security.md)） |
| **Delete / Restore（刪除／還原）** | 停用該帳戶登入權限並完整保留過往稽核記錄（勾選「顯示已移除用戶」即可按 **Restore** 還原） |

如需指派或交接管理員權限，請參閱 [更換管理員](change-admin.md)；各細項權限對照請見 [權限：誰可以做甚麼](permissions.md) 及 [PII 與角色遮蔽](pii.md)。
