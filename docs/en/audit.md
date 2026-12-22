<p class="kicker">Workspace</p>

# Audit

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/21-audit.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/21-audit.mp4?v=20261116"></video>
  <figcaption>Watch the video</figcaption>
</figure>

**Audit** records an immutable trail of workspace activity. The subtitle reads **Every read, move, correction and download, with who did it**.

<figure class="shot">
  <img src="assets/audit.png" alt="Audit page showing Who and What dropdown filters, Filter, Export CSV, and timestamped document events">
  <figcaption>Filter audit events by Who and What, then export matching rows to CSV.</figcaption>
</figure>

## Filter & export audit logs

Use the controls across the top of **Audit** to narrow down events:

| Control | What it does |
|---|---|
| **Who** | Filter by **All people**, a specific user account (`Name (email)`), `System` processing events, or external e-sign / guest share actors |
| **What** | Filter by **All events** or a specific action type (such as `Document previewed`, `Arriving`, `Read finished`, `schema extraction completed`, `Renamed`, downloads, corrections, or access denials) |
| **Filter** | Opens additional date/detail filters |
| **Export CSV** | Downloads the currently filtered audit log as a CSV spreadsheet |

## Who can see what (Audit scope)

- **Built-in Admin** — Can view and filter audit history across **all users** in the company workspace.
- **Standard / non-admin users** — Can view **only their own** audit entries; filtering or querying other colleagues' activity is blocked automatically.

## Table columns

| Column | What it shows |
|---|---|
| **When** | Timestamp of the event |
| **Who** | Signed-in user, system worker, or external signer/guest identifier |
| **What** | Recorded event badge |
| **Document** | Target filename or folder (or `—` for workspace-level policy events) |
