<p class="kicker">Workspace · Signing &amp; Share</p>

# Share management

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/04-signing-and-shares-poster.png" src="../assets/tutorials-2026-12/04-signing-and-shares.mp4"></video>
  <figcaption>Watch how Signing and Share Management work — switching Active / Cancelled signature tabs, filtering Active / Revoked share and drop-off links, inspecting guest access events, and revoking links.</figcaption>
</figure>

**Share Management** sits under **Workspace → Signing & Share → Share Management**. It gives administrators and authorized file owners one place to audit and revoke every external link across the workspace — both outbound **Share links** and inbound **Drop-off links**.

<figure class="shot">
  <img src="assets/share-management.png" alt="Share Management page showing Share links and Drop-off links cards, each with Active and Revoked filter tabs">
  <figcaption>Share Management separates Active and Revoked links for both Share links and Drop-off links.</figcaption>
</figure>

## End-to-end flow

1. **Create a link in Drive**:
   - Open a document's **Share** tab in Drive to create a protected **Share link** (with optional recipient email OTP, allowed IP/CIDR ranges, view/download/print ACL, and expiry).
   - Or open a folder in Drive and click **[Drop-off link](drive-dropoff.md)** so external guests can upload files into that folder without a VisionDoc account.
2. **Track active links & guest access**:
   - Open **Signing & Share → Share Management**.
   - Use the **Active (N)** and **Revoked (N)** tabs at the top right of each card to focus on live links or review historical ones.
   - On any **Share link** row, click the `▸` expand arrow on the left to inspect its **guest access log** (timestamps, verification events, and downloads).
3. **Revoke access immediately**:
   - Click **Revoke** on any active Share link or Drop-off link and confirm. The link stops working immediately and moves from the **Active** tab to the **Revoked** tab. Files already uploaded through a drop-off link remain safely in Drive.

## What each table shows

### Share links

Requires the secure sharing module and `download:secure` permission. The table scrolls horizontally so long paths and ACL columns stay aligned:

| Column | Meaning |
|---|---|
| **▸** | Expands recorded guest access events for that link |
| **Shared file name & Location** | Which document was shared and its folder in Drive |
| **Share link** | Link status (for security, the raw token URL is shown only once at creation time; create a new link if you need a fresh URL) |
| **Email & Allowed CIDRs** | Restricted recipient email (OTP) and any IP/CIDR allow-list |
| **ACL** | Granted view / download / print permissions (for example `v1/d0/p0` = view only) |
| **Status & Access count** | `active` or `revoked`, plus how many times the link was accessed |
| **Expires & Actions** | Expiration timestamp and **Revoke** button |

### Drop-off links

Requires the drop-off module and `drive:write` permission:

| Column | Meaning |
|---|---|
| **Drop-off link** | Destination folder name, full guest upload URL, and **Copy** button |
| **User** | Team member who created the link |
| **Uploaded** | Number of guest files received through this link |
| **Status & Expires** | `open` (under **Active**) or `revoked` (under **Revoked**), plus expiry date |
| **Actions** | **Revoke** turns off further uploads |
