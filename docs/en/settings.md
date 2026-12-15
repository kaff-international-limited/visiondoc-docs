<p class="kicker">Workspace</p>

# Settings

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/24-settings.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/24-settings.mp4?v=20261116"></video>
  <figcaption>Watch the video</figcaption>
</figure>

**Settings** is where administrators configure workspace defaults, notifications, records numbering, extraction schemas, security policies, and retention.

<figure class="shot">
  <img src="assets/settings.png" alt="Settings page with General, Notifications, Records, and protection cards">
  <figcaption>Workspace settings overview.</figcaption>
</figure>

| Section | What it controls |
|---|---|
| **General** | Company display name, default language, and workspace defaults |
| **Notifications** | Alert recipients and branded email delivery preferences |
| **Records** | Running record numbers on files, barcode/QR/Data Matrix labels, and physical shelf locations |
| **PII & Role Masking** | Sensitive data detection and per-role redaction rules — see [PII and role masking](pii.md) |
| **Watermark** | Visible and forensic tracing watermarks on exported files — see [Watermark tutorial and samples](watermark.md) |
| **Retention & Legal Hold** | Retention policies, AI keep-period suggestions, legal holds, and disposal sweeps — see [Retention](retention.md) |
| **Extraction schemas** | Document types and structured fields read by OCR (powering [Drive custom columns & Accuracy % badges](drive-view.md), [eForm Engine (Beta)](eform-engine.md), and [Rules & triggers](rules.md)) |
| **Ingest API** | API keys and endpoints for automated document ingestion (`/settings/ingest-api`) |
| **AI Model & Usage** | Model settings and workspace storage/AI metering (for per-feature token charts, see [AI token usage](ai-usage.md)) |

## Branded notification emails & one-click email mute

VisionDoc sends branded HTML emails for workflow stage assignments, overdue workflow reminders, e-signature requests, and [Triggering Rules](rules.md).

Every non-security notification email includes a signed one-click button in the footer: **「不要再通知我 · Mute notifications」**.

- Clicking **Mute notifications** in an email client immediately mutes future workflow and reminder emails for that email address **without requiring a login**.
- The confirmation page provides an immediate one-click **Re-enable notifications (恢復通知)** button so recipients can unmute themselves at any time.
- **Security, sign-in, password reset, and one-time passcode (OTP) emails are never muted**, ensuring account security and guest verification always work.

## Changing and verifying a setting

1. Confirm you are in the intended company workspace and hold **Edit settings** (`settings:edit`).
2. Update the section and click its **Save** button, checking for the confirmation toast.
3. Test with a non-admin account when verifying access restrictions or masking (Admin accounts bypass file ACLs and role masking by design). Review recorded policy changes in **[Audit](audit.md)**.
