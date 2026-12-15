<p class="kicker">Records</p>

# Retention

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/25-retention.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/25-retention.mp4?v=20261116"></video>
  <figcaption>Watch the video</figcaption>
</figure>

<figure class="shot">
  <img src="assets/settings.png" alt="Settings page, including Retention and Legal Hold">
  <figcaption>Retention &amp; Legal Hold is available in Settings across VisionDoc workspaces.</figcaption>
</figure>

**Retention** controls how long records are kept before flagging or disposal, and protects disputed or audited files under **Legal Hold**. It is enabled across VisionDoc workspaces and operates at two levels: per file/folder in **Drive**, and workspace-wide in **Settings → Retention & Legal Hold**.

## 1. Set or accept a Keep period in Drive

Right-click a file or folder in **Drive** (or open a file's preview drawer) and click **Keep period**:

| Field / Choice | What it means |
|---|---|
| **Source** | Shows where the active rule comes from: `this file`, `folder`, `classification`, `tenant (all)`, `AI suggestion (not accepted)`, or `none` |
| **Expires** | Calculated expiry date, or `none` (displays **`on hold`** if covered by an active Legal Hold) |
| **Inherit (folder / tenant policy)** | Follows the parent folder default or company-wide retention policy |
| **Keep for N days** | Retains the file or folder contents for a fixed number of days (for example `365` for 1 year or `2555` for 7 years) |
| **Keep until date** | Retains until a specific calendar date |
| **Keep permanently** | Never expires |

When VisionDoc reads a document, AI can propose a **keep-period suggestion** (for example, 7 years for tax invoices). **An AI suggestion never auto-disposes a file** — it takes effect only after an administrator clicks **Accept suggestion** or **Save keep period**.

## 2. Workspace policies, Legal Holds, and Disposal Sweep

Open **Settings → Retention & Legal Hold**:

- **AI keep-period prompt** — Customize the guidance AI uses when suggesting keep periods (or leave blank to use VisionDoc's built-in schedule).
- **Retention policies** — Define company rules by **Retention days**, action (**dispose** vs **flag**), and scope (**all documents** vs **by classification**, such as `CONFIDENTIAL` or `RESTRICTED`).
- **Legal holds** — Enter a **Matter name**, optional **Reason**, and **Job IDs**, then click **Place hold**. Any file under an active hold is marked `on hold` and skipped by disposal sweeps until you click **Release**.
- **Retention preview & Run disposal sweep** — Preview counts of live, expired, on-hold, and disposable records before running **Run disposal sweep** (permanent disposal asks for explicit confirmation and cannot be undone).
