<p class="kicker">Work</p>

# Start workflow

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/02-workflow-designer-poster.png" src="../assets/tutorials-2026-12/02-workflow-designer.mp4"></video>
  <figcaption>Watch how published workflows appear on Start Workflow and launch</figcaption>
</figure>

**Start Workflow** is the first item under **Workflow** in the left menu (and the **Workflows** tab on the Dashboard). The subtitle reads **Choose a workflow to get started.**

<figure class="shot">
  <img src="assets/start-workflow.png" alt="Start Workflow page showing E-Expense and custom Published workflow cards">
  <figcaption>Built-in E-Expense alongside custom Published workflows created in Workflow Designer (Beta).</figcaption>
</figure>

## End-to-end flow: three ways a workflow starts

Depending on how the workflow was configured by an administrator in **[Workflow designer (Beta)](workflow-designer.md)**, clicking a card on **Start Workflow** launches one of three flows:

1. **Built-in E-Expense** — Opens the **E-Expense** form where you enter claim lines, attach receipt images/PDFs, and submit for approval (with CSV/PDF export support).
2. **Published workflow linked to an eForm** — Opens the bound form directly in **[eForm Engine (Beta)](eform-engine.md)**. When you fill, sign, and submit that form, VisionDoc automatically starts Step 1 of the approval workflow.
3. **Published document approval workflow** — Opens the **Start workflow** dialog right on screen:
   - Enter a clear request title or note.
   - Pick an existing file from **Drive** (for example a quotation PDF in `Home/Quotation` or an invoice in `Home/Invoice`) or attach a document.
   - Click **Start**. VisionDoc creates the workflow record, routes Step 1 to the configured role, user, group, title, or external signer, and sends an automatic branded notification email.

Track everything you submit — or withdraw a pending request — in **[Inbox & outbox](inbox.md)**. If an admin moves a workflow to **Reserved** in **Workflow Designer (Beta)**, it is temporarily hidden from **Start Workflow** until re-published.

> **Plan scope:** **Starter** and **Advance** bundle workspaces include the built-in **E-Expense** workflow only. Custom workflows, **Workflow Designer (Beta)**, and **Workflow Store** (`/workflows/store`) are available on Full Function or explicitly enabled workspaces.
