<p class="kicker">Workspace</p>

# People & access

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/13-audit-and-people-poster.png" src="../assets/tutorials-2026-12/13-audit-and-people.mp4"></video>
  <figcaption>Watch the updated People, Groups, Titles & Custom Roles walkthrough</figcaption>
</figure>

**People & Access** controls who can sign in, their roles, their department **Groups**, their job **Titles**, batch user import/export, and per-user upload quotas.

<figure class="shot">
  <img src="assets/people.png" alt="People & Access page showing People and Custom Roles tabs, Groups and Titles cards, Import/Export users, and per-user Role, Title, Group, Info, Quota Config, Reset password, and Delete controls">
  <figcaption>Manage people, department groups, job titles, batch spreadsheet imports, and per-user upload quotas.</figcaption>
</figure>

## Top controls & batch import

- **People / Groups / Titles / Custom Roles** — Use the unified directory tabs across the top of **People & Access** to switch between managing user accounts, department **Groups**, job **Titles**, and **Custom Roles**.
- **Add department & Add person** — Create a new department group or add an individual user account at the top right.
- **Show removed users** — Tick to reveal deactivated accounts so you can audit or **Restore** them.
- **Download template / Import users / Export users** — Download the standard spreadsheet template, batch-import multiple user accounts from Excel/CSV, or export the current directory.

## Groups and Titles — powering workflows & triggers

- **Groups** *(departments such as `Finance`, `Operations`, `Sales`)* — Add departments in the **GROUPS** card, then assign each person via the **Group** dropdown on their row.
- **Titles** *(job functions such as `Dept Head`, `Accountant`)* — Add job titles in the **TITLES** card, then assign them via the **Title** dropdown on each person's row.
- Both **Groups** and **Titles** can be selected directly as recipients in **[Workflow designer (Beta)](workflow-designer.md)** and **[Rules & triggers](rules.md)**.

## Per-user actions

| Control | What it does |
|---|---|
| **Role + Save** | Assign `Admin`, `Compliance`, `Uploader`, or a custom role, then click **Save** |
| **Title & Group** | Assign the person's job title and department group |
| **Named** | A **Named** account uses a sign-in seat. A **Non-Named** account has no sign-in access and uses no named seat. Starter and Advance allow you to add Non-Named accounts even when all named seats are in use. |
| **ⓘ Info** | Inspect effective permissions and update user details / email address |
| **Quota Config** | Set or adjust the user's upload storage quota |
| **Reset password** | Generates a one-time replacement password (absent on your own row — use [Security](security.md) to change your own password) |
| **Delete / Restore** | Deactivates sign-in while preserving audit history (tick **Show removed users** to **Restore**) |

To promote or hand over the **Admin** role safely, see [Change the admin](change-admin.md). For detailed permission mappings, see [Permissions: who can do what](permissions.md) and [PII and role masking](pii.md).
