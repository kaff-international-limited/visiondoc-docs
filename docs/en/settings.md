<p class="kicker">Workspace</p>

# Settings

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/14-security-and-settings-poster.png" src="../assets/tutorials-2026-12/14-security-and-settings.mp4"></video>
  <figcaption>Watch the updated Settings, Security Centre, Masking & Redeem Code walkthrough</figcaption>
</figure>

**Settings** is where administrators configure workspace defaults, records numbering, data protection, retention, extraction schemas, billing/usage, and ingestion APIs.

<figure class="shot">
  <img src="assets/settings.png" alt="Settings page showing Workspace, Protection, and This Workspace configuration cards">
  <figcaption>Workspace, Protection, and This Workspace settings cards.</figcaption>
</figure>

| Group | Card | What it controls |
|---|---|---|
| **Workspace** | **General** | Company display name, default language, sensitivity options, read-only support contact (`support@visiondoc.ai`), and workspace defaults |
| **Workspace** | **Records** | Automatic running numbers (Prefix, Digits, **Number by tag**), barcode/QR/Data Matrix stickers, physical shelf locations, and shared **Named Counters** across Rules & E-Expense |
| **Workspace** | **Workspace Modules** | *(When enabled by Staff)* Self-service module toggles for workspace administrators |
| **Protection** | [Security Centre](security-centre.md) | Review coverage, check server key configuration and verify the workspace. |
| **Protection** | **PII** | Sensitive personal data categories detected and who may view them — see [PII and role masking](pii.md) |
| **Protection** | **Watermark** | Visible and forensic tracing watermarks on exported files — see [Watermark tutorial and samples](watermark.md) |
| **Protection** | **Role Masking** | Per-role field and pattern redaction rules — see [PII and role masking](pii.md) |
| **Protection** | **Retention & Legal Hold** | Retention policies, AI keep-period suggestions, legal holds, and disposal sweeps — see [Retention](retention.md) |
| **This Workspace** | **Extraction schemas** | Document types and structured fields read by OCR (powering [Drive custom columns & Accuracy % badges](drive-view.md), [eForm Engine (Beta)](eform-engine.md), and [Rules & triggers](rules.md)) |
| **This Workspace** | **Usage & Billing** | Storage/OCR allowances, plan & seats (for per-feature AI token pie charts, see [AI token usage](ai-usage.md)) |
| **This Workspace** | **Custom Roles** | Custom permission combinations beyond built-in Admin, Compliance, and Uploader — see [Permissions](permissions.md) |
| **This Workspace** | **Ingest API & API (Swagger)** | JWT credentials to upload files programmatically into target folders (`/settings/ingest-api`) and interactive Swagger API documentation |

Any signed-in member can [redeem a code for the current company](invitation-and-code.md). Check the workspace before using a QR link.

## Branded notification emails & one-click email mute

On cloud workspaces using VisionDoc's managed email service, **email notifications are enabled automatically for all users by default** (sent from `no-reply@visiondoc.ai` with SPF/DMARC alignment). VisionDoc sends branded HTML emails for workflow stage assignments, overdue workflow reminders, e-signature invitations, and [Triggering Rules](rules.md).

Every non-security notification email includes a signed one-click button in the footer: **「不要再通知我 · Mute notifications」**.

- Clicking **Mute notifications** in an email client immediately mutes future workflow and reminder emails for that email address **with zero login required**.
- The confirmation page provides a one-click **Re-enable notifications (恢復通知)** button so recipients can unmute themselves at any time.
- **Security, sign-in, password reset, and one-time passcode (OTP) emails are never muted.**

## Changing and verifying a setting

1. Confirm you are in the intended company workspace and hold **Edit settings** (`settings:edit`).
2. Update the card and click **Save**, verifying the confirmation toast.
3. Test access or masking policies with a non-admin account (Admin accounts bypass file ACLs and role masking by design), and verify policy events in **[Audit](audit.md)**.
