<p class="kicker">Work</p>

# Inbox & outbox

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/11-inbox-and-applications-poster.png" src="../assets/tutorials-2026-12/11-inbox-and-applications.mp4"></video>
  <figcaption>Watch the updated Inbox & Outbox walkthrough</figcaption>
</figure>

**Inbox & Outbox** tracks every approval workflow in progress or completed. The subtitle reads **Incoming approvals, submitted work, and decisions in one place.**

<figure class="shot">
  <img src="assets/inbox.png" alt="Inbox & Outbox showing scope counters, User vs Admin view toggle, field search, Export CSV and Export Excel, and workflow cards with Terminate action">
  <figcaption>Inbox &amp; Outbox with All visible, Waiting for you, Submitted by you, and Processed by you counters, plus Export CSV and Export Excel.</figcaption>
</figure>

## How approvals move through Inbox & Outbox

1. **Find your task** — When a step is assigned to you, your role, group or title, check the count beside **Inbox & Outbox**. You may also receive an email if notifications are enabled for that step.
2. **Choose the scope** — With [View all company workflows](permissions.md), switch between your own workflows and the company view. You can only decide a step when you are eligible to act on it.
3. **Review & decide (`Waiting for you`)** — Open any pending item to inspect its attached document, extracted fields, or submitted [eForm Engine (Beta)](eform-engine.md) answers and AI review flags, then **Approve** or **Return / Reject** with comments.
4. **Withdraw or Terminate**:
   - **Withdraw** — Submitters can withdraw their own pending request (`Requester withdrew`).
   - **Terminate** — Administrators can click **Terminate** right on a pending workflow card (`Terminated by admin`) when a request is superseded or stuck. Stopped items remain preserved in processed history for auditability, while personal clutter can be tidied in `/workflows/trash`.

## Search, filters & spreadsheet export

| Control | What it does |
|---|---|
| **All visible / Waiting for you / Submitted by you / Processed by you** | One-click summary counters across the top |
| **Field search (`Last Submitted by` / `Assigned to` / record)** | Pick which field to search and type keywords in **Search selected field** |
| **Type / Status / Created from – to** | Filter by workflow definition, status (`Draft`, `Pending`, `Approved`, `Rejected`, `Returned`, `Completed`, `Cancelled`, `Requester withdrew`, `Terminated by admin`), and dates |
| **Export CSV & Export Excel** | Download the filtered workflow records as `.csv` or `.xlsx` |

**Preview** · [Expanded templates and approval routes](workflow-preview.md)
