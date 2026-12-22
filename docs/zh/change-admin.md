<p class="kicker">工作區</p>

# 更換管理員

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/13-audit-and-people-poster.png" src="../assets/tutorials-2026-12/13-audit-and-people.mp4"></video>
  <figcaption>觀看最新版人員與管理員設定短片</figcaption>
</figure>

**更換管理員** 是在 **人員與權限（People & Access）** 將某位同事的角色設為 **Admin（管理員）**，或將管理員權限交接給另一位同事。更改角色不會變動原有密碼。

1. 以 **Admin** 帳戶登入 **[https://app.visiondoc.ai](https://app.visiondoc.ai)**，開啟左側 **工作區 → 人員與權限**。
2. 找到該同事的一列（若尚未建立帳戶，請先按右上角 **新增人員 Add person**）。
3. 在該列的 **角色（Role）** 下拉選單選擇 **Admin**（內建角色包括 **Admin**、**Compliance** 與 **Uploader**，下方亦會列出公司已建立的自訂角色）。
4. 按旁邊的 **儲存（Save）** 按鈕（當所選角色與原本不同時，**Save** 便會啟用）。

儲存後系統會自動登出該名同事；對方重新登入後即享有新的管理員權限。

<figure class="shot">
  <img src="assets/change-admin.png" alt="人員與權限清單，顯示每列的角色下拉選單、Save 按鈕、Named 狀態、Info、配額設定、重設密碼及刪除按鈕">
  <figcaption>在目標同事一列的 Role 選單揀選 Admin，再按旁邊的 Save。</figcaption>
</figure>

## 交接公司管理員注意事項

**請務必先將新管理員設為 `Admin` 並按 `Save` 儲存成功後，才更改你自己那一列的角色。**

- 當你把自己的角色由 `Admin` 改為其他角色並按 **Save**，系統會即時將你登出並返回登入頁。
- 系統不會自動保留後備管理員——如果最後一位 **Admin** 把自己改成 **Uploader**，工作區內將無人能再修改角色權限。

## 常見區分

- **角色（Role）vs 具名席位（Named）** — 更改角色不會額外消耗席位。只有勾選為 **Named** 的帳戶才可登入（例如 **Starter** 方案含 2 個具名席位、**Advance** 含 5 個具名席位）；你不能取消自己帳戶的 **Named** 勾選。
- **更改角色 vs 刪除（Delete）** — 按列尾的 **Delete** 會停用該帳戶登入（稽核記錄仍會保留，勾選 **Show removed users** 可按 **Restore** 還原）。若只想調整管理權限而保留對方登入，請只修改 **Role** 並按 **Save**。
- **密碼保持不變** — 轉換角色不會重設密碼；僅在同事無法登入時才需使用 **Reset password**（或請對方在 [登入](sign-in.md) 頁面按 **忘記密碼** 自行重設）。
