<p class="kicker">Work</p>

# Inbox & outbox

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/15-inbox-and-outbox.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/15-inbox-and-outbox.mp4?v=20261116"></video>
  <figcaption>Watch the video</figcaption>
</figure>

**Inbox & Outbox** tracks every approval workflow in progress or completed. The subtitle reads **Incoming approvals, submitted work, and decisions in one place.**

<figure class="shot">
  <img src="assets/inbox.png" alt="Inbox & Outbox showing scope counters, User vs Admin view toggle, field search, Export CSV and Export Excel, and workflow cards with Terminate action">
  <figcaption>Inbox &amp; Outbox with All visible, Waiting for you, Submitted by you, and Processed by you counters, plus Export CSV and Export Excel.</figcaption>
</figure>

## How approvals move through Inbox & Outbox

1. **Automatic notification** — When a workflow reaches a stage assigned to your role, user account, group, or job title, the badge next to **Inbox & Outbox** updates and VisionDoc emails a branded notification link.
2. **Choose personal vs company-wide scope** *(Admins)* — Workspace administrators can toggle between **User — my workflows** (items involving you) and **Admin — all company workflows** (oversight across the entire company).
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
