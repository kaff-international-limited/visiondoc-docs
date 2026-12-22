<p class="kicker">Workspace</p>

# Rules & triggers

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/03-rules-and-triggers-poster.png" src="../assets/tutorials-2026-12/03-rules-and-triggers.mp4"></video>
  <figcaption>Watch how Rules work — right-clicking a folder in Drive to create a Triggering Rule with an AI-drafted email reminder, and configuring Uploading / Auto-filing rules with dynamic folder tokens.</figcaption>
</figure>

**Rules** sits under **Workspace** and automates two kinds of document work:

1. **Uploading Rules (Auto-filing & arrival actions)** — Run in priority order as soon as any new document arrives, filing it into dynamic folders, creating folder hierarchies, renaming, tagging, emailing, or quarantining.
2. **Triggering Rules (Folder & file triggers)** — Watch a specific folder or file in Drive and fire scheduled **branded HTML email reminders**, e-sign reminders, or rubbish-bin cleanup when a file arrives, a schema changes, or an extracted date/amount condition matches.

Use the filter bar at the top of **Rules** to switch between **All rule types**, **Uploading Rule**, and **Triggering Rule**, or filter by **Enabled** / **Disabled**, condition, and action.

---

## Flow 1: Uploading & auto-filing rules

<figure class="shot">
  <img src="assets/rules.png" alt="Rules composer showing Fields you can use, AI rule generator, matching conditions, and folder filing actions">
  <figcaption>Creating an Uploading Rule with dynamic template tokens and the AI rule builder.</figcaption>
</figure>

### How to set up automatic filing

1. Open **Workspace → Rules** and click **New rule**.
2. *(Optional)* Type what you want in **✨ Describe a rule and let AI build it** (for example: *Move incoming PDF invoices into Home/Invoice by year and month and tag them #ap*) to pre-fill conditions and actions.
3. Choose one or more matching **Conditions** (`document_type`, `file_name`, `source_folder`, `content_keyword`, `sensitivity`, `pii_type`, `risk_score`, or `file_size_kb`).
4. Add one or more **Actions**:

| Action | What it does |
|---|---|
| **Move to folder** | Files the document into the folder path. **The first `Move to folder` action relocates the file; any additional `Move to folder` actions save extra copies** into those folders |
| **Create folder** | Creates empty sibling/project subfolders (such as contract stage folders) without copying the file into them |
| **Rename** | Renames the file using extracted tokens such as `{company_name}_{invoice_no}_{date}` |
| **Tag** | Stamps a searchable `#tag` on the file |
| **Send email** | Sends an immediate alert to the specified address |
| **Quarantine** | Places high-risk documents into quarantine for review |

### Dynamic subfolders from filename or extracted fields

Expand **Fields you can use** while editing a rule to insert dynamic folder levels:

- **Subfolder from uploaded filename**:
  - `{file_name}` — Filename without extension (e.g. `Invoice_20261215`)
  - `{filename_date:yyyy}` — Year (`2026`)
  - `{filename_date:yyyyMM}` — Year + month (`202612`)
  - `{filename_date:yyyyMMdd}` — Full date (`20261215`)
- **Subfolder from extracted schema fields**: Append any extracted field (such as `{client_name}` or `{contract_number}`), or pick the **Contract folder structure** preset to file under `{contract_number}/0. Preliminary Information` and create sibling folders automatically.

Click **Save** to enable the rule for new uploads. Click **Run over existing** at the top right whenever you want to apply enabled uploading rules to files already in Drive.

---

## Flow 2: Triggering rules (Folder & file triggers)

A **Triggering Rule** is tied to a specific folder or document in Drive — ideal for contract expiry reminders, new-invoice review alerts, or auto-cleaning temporary folders.

<figure class="shot">
  <img src="assets/trigger-rule.png" alt="Triggering rule editor opened for Home/Invoice, showing condition, action, recipient groups/titles/users, schedule, and reminder message">
  <figcaption>The Triggering rule editor scoped to the Home/Invoice folder.</figcaption>
</figure>

### Step-by-step flow

1. Open **Drive**, **right-click** the target folder (such as `Invoice`) or individual file, and click **Trigger**. VisionDoc opens **Rules** with the **Triggering rule editor** already scoped to that folder or file.
2. Enter a **Rule name** and choose **When (Condition)**:
   - **File uploaded or moved into folder** — Fires whenever a document lands in that folder.
   - **Extraction schema changes** — Fires when the document's assigned schema changes.
   - **Extracted field value** — Picks schemas used in that target scope and evaluates a field:
     - *Dates* (e.g. `Expiry Date` or `Due Date`): **Days from today** (`offset`, such as `-30` for 30 days before expiry).
     - *Numbers / amounts*: **Greater than**, **Equal to**, or **Less than**.
     - *Text / options*: **Equals**, **Similar text**, **Contains option**, or **Option changes**.
3. Choose **Then (Action)**:
   - **Email reminder** — Sends a **branded VisionDoc HTML email** to all selected recipients.
   - **Remind uploader to e-sign** — Prompts the uploader to complete signature steps.
   - **Move to Rubbish Bin** — Automatically moves matching expired/temporary items to the Rubbish Bin.
4. **Select recipients & AI-draft the message** *(for Email reminder)*:
   - Pick any combination of individual **Users**, **Groups** (departments/teams), and **Titles** (job titles).
   - Use **AI Draft Reminder** — describe the reminder intent in one phrase and let AI write a clear, polite reminder message, or edit the message text directly.
   - Set **Frequency / Schedule**: run **Once**, or repeat on an interval with an optional **Max times** cap and **Start / End** date window.
5. Click **Save**. Your trigger appears on the **Rules** page (filterable via **Triggering Rule**), where you can pause, edit, or delete it at any time.

> **One-click email mute:** Every reminder email sent by VisionDoc includes a signed **「不要再通知我 · Mute notifications」** button at the bottom so recipients can mute or re-enable non-security reminder emails in one click without signing in.

---

## Flow 3: Identifier rules & shared named counters

- **Identifier rules** (`/settings/identifier-rules`) — Evaluate incoming documents in priority order (**first-match**) using **Existing tag**, **Content contains** (OCR text), or **AI description** (plain-language criteria). The first matching rule stamps a standardized identifier tag (fixed string such as `invoice_hongtu` or template such as `IN-{invoice_number}`). When **Number by tag** is enabled in **Settings → Records**, that tag automatically assigns the document to its own independent running-number sequence.
- **Shared Named Counters** — Named auto-numbering counters are shared between **Rules** and **E-Expense** so document references stay sequential across workflows and automated filing.
