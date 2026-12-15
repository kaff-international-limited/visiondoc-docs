<p class="kicker">Work</p>

# Inbox & outbox

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/15-inbox-and-outbox.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/15-inbox-and-outbox.mp4?v=20261116"></video>
  <figcaption>Watch the video</figcaption>
</figure>

**Inbox & outbox** tracks every approval workflow in progress or completed. The subtitle reads **Incoming approvals, submitted work, and decisions in one place.**

<figure class="shot">
  <img src="assets/inbox.png" alt="Workflow inbox with Waiting for you selected">
  <figcaption>Filter across All visible, Waiting for you, Submitted by you, and Processed by you.</figcaption>
</figure>

## How approvals move through Inbox & outbox

1. **Automatic notification** — When a workflow reaches a stage assigned to your role, user account, group, or job title, the badge count next to **Inbox & Outbox** increases and VisionDoc emails a branded notification link (unless email notifications were turned off on that step or muted by you).
2. **Review & decide (`Waiting for you`)** — Open the item to inspect the attached document, extracted fields, or submitted [eForm Engine (Beta)](eform-engine.md) answers and AI review flags. Approve, return/reject with comments, or complete your assigned reviewer decision. Once acted on, **Waiting for you** drops by one and **Processed by you** goes up by one.
3. **Track or stop (`Submitted by you`)**:
   - **Withdraw** — If you submitted a request by mistake or need to revise it before final completion, use **Withdraw** on your pending submission. Withdrawn and stopped items remain preserved in processed history with clear status flags for auditability.
   - **Terminate** — Authorized administrators/approvers can **Terminate** a stuck or superseded workflow instance with an audited status flag.
   - **Personal Trash** — Clean up personal stopped/draft items via personal workflow trash (`/workflows/trash`) without erasing company audit records.

## Filtering & export

| Control | What it does |
|---|---|
| **All visible / Waiting for you / Submitted by you / Processed by you** | Quick scope counters across the top |
| **Search records, stages, or assignees** | Instant keyword filter |
| **Type / Status / Created from – to** | Filter by workflow type, status (including active, approved, rejected, withdrawn, or terminated), and creation date range |
| **Export CSV** | Downloads the currently filtered workflow list (expense records also support formatted PDF/CSV export) |
