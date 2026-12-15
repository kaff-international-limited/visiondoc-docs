<p class="kicker">Workspace · Signing &amp; Share</p>

# Signing

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/04-signing-and-shares-poster.png" src="../assets/tutorials-2026-12/04-signing-and-shares.mp4"></video>
  <figcaption>Watch how Signing filter tabs (All, Active, Cancelled) and Share Management work</figcaption>
</figure>

**Signing** sits under **Workspace → Signing & Share → Signing**. It tracks external and internal e-signature requests across your company so you can send reminders, resend links, or cancel requests without opening each document.

<figure class="shot">
  <img src="assets/signing.png" alt="Signing page showing All, Active, and Cancelled filter tabs and Pending signatures table">
  <figcaption>Signing inbox with All, Active, and Cancelled filter tabs and Status badges.</figcaption>
</figure>

## End-to-end signing flow

1. **Send for e-Sign**:
   - Open any document in **Drive** and click **Request e-Sign** (or trigger an external signature step from [Workflow designer (Beta)](workflow-designer.md) or a [Drop-off link](drive-dropoff.md) with **Then request e-sign**).
   - Add one or more signers (name and email). When sent, VisionDoc delivers a concise, branded e-sign invitation email and shows a confirmation toast naming the recipient email addresses (`Signing links e-mailed (...)`).
2. **Filter by status in Signing**:
   - Use the top-right tabs — **All (N)**, **Active (N)**, and **Cancelled (N)** — to focus on open requests or inspect cancelled/declined ones.
3. **Remind, Resend, or Cancel**:
   - Use **Actions** on any **Active** row to send a reminder email, resend the signing link, or **Cancel** the request. Cancelled or declined requests automatically move into the **Cancelled** tab.

## Columns in Pending signatures

| Column | What it shows |
|---|---|
| **Title** | Document or signature request title |
| **Status** | Current request state (`Active`, `Cancelled`, or `Declined`) |
| **Not signed** | Signer email addresses still pending signature |
| **Sent & Last reminder** | When the invitation and most recent reminder went out |
| **Expiry** | Deadline after which the signing link expires |
| **Actions** | **Remind**, **Resend**, or **Cancel** |

To audit or revoke external document share links and guest drop-off links, open **[Share management](share-management.md)** right below **Signing**.
