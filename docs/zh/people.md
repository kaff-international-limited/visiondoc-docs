<p class="kicker">工作區</p>

# 人員與權限

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/22-people-and-access.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/22-people-and-access.mp4?v=20261116"></video>
  <figcaption>觀看短片（英文旁白及字幕）</figcaption>
</figure>

**人員與權限（People & Access）** 管理誰可以登入公司工作區、各人的角色權限、所屬部門 **群組（Groups）**、**職稱（Titles）** 以及個人上傳配額。

<figure class="shot">
  <img src="assets/people.png" alt="人員與權限頁面，顯示群組與職稱管理">
  <figcaption>統一設定人員、部門群組及職稱。</figcaption>
</figure>

## 群組（Groups）與職稱（Titles）如何串連審批流程與觸發提醒

在此頁建立好公司的 **群組** 與 **職稱** 後，即可直接用於跨模組的多類型收件人指派：

- **群組（Groups）** *(部門或團隊，例如 `Sales`、`Accounting`、`IT`)* — 建立群組並在每位同事列上勾選後，即可在 **[流程設計器 (Beta)](workflow-designer.md)** 將審批步驟指派給整個部門，或在 **[規則與觸發條件](rules.md)** 向整個群組發送提醒電郵。
- **職稱（Titles）** *(職務頭銜，例如 `Dept Head`、`Finance Manager`、`Accountant`)* — 建立職稱並指派予對應同事後，審批流程與觸發規則可直接按「職稱」路由；日後人事調動只需在此頁更新職稱勾選，無需逐一重改流程圖。
- **試算表批次匯入、修改電郵與上傳配額** — 管理員除可逐一新增用戶外，亦支援以 Excel／CSV 試算表批次匯入帳號、更新用戶電郵地址及設定上傳配額。

如需指派或轉移管理員角色，請參閱 [更換管理員](change-admin.md)。有關角色聯集／交集（Union／Intersect）、自訂角色及個別資料夾權限的詳細對照，請參閱 [權限：誰可以做甚麼](permissions.md) 及 [PII 與角色遮蔽](pii.md)。
