<p class="kicker">Workflow · Beta</p>

# eForm Engine <span class="badge-beta">Beta</span>

<div class="beta-note">
  <strong>Beta feature.</strong> <strong>eForm Engine (Beta)</strong> is VisionDoc's multi-page visual form studio and application workspace. It must be enabled for your company workspace. Administrators design and publish templates (<code>eform:design</code>), while team members fill out published forms and upload supporting documents (<code>eform:use</code>). For quick one-page public survey links, see <a href="eform-designer.html">E-form designer (Beta)</a>.
</div>

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/01-eform-engine-poster.png" src="../assets/tutorials-2026-12/01-eform-engine.mp4"></video>
  <figcaption>Watch how eForm Engine (Beta) works — switching between Fill out forms and Design templates, generating a multi-page draft, inspecting fields on the visual canvas, and testing in Preview.</figcaption>
</figure>

**eForm Engine** separates **designing reusable templates** from **filling out individual records**:

- **Design templates** builds a multi-page form template with formulas, line-item tables, handwritten signatures, barcode/QR fields, and optional approval workflow routing. Editing a template draft never alters records that people have already submitted.
- **Fill out forms** is where staff open a published form, upload receipts or supporting files for **AI autofill**, sign, and submit. Each submission creates its own versioned, encrypted record.

<figure class="shot">
  <img src="assets/eform-fill.png" alt="eForm Engine landing screen showing Fill out forms and Design templates tabs">
  <figcaption>eForm Engine opens on Fill out forms. Managers with design permission also see Design templates.</figcaption>
</figure>

## End-to-end flow: how eForm Engine works

| Stage | Who acts | What happens |
|---|---|---|
| **1. Create or import a draft** | Form designer / Admin | Start from **+ New form**, **Purchase request template**, **Import JSON**, or upload an existing PDF/DOCX/image via **Upload reference** and click **Generate editable form** |
| **2. Configure fields & workflow** | Form designer / Admin | Arrange fields on the canvas, set formulas/validations in the docked inspector, map fields under **Data Mapping**, choose an **Approval workflow** in **Settings**, and test in **Preview** |
| **3. Publish** | Form designer / Admin | Click **Publish**. The template becomes available in **Fill out forms** (and in [Start workflow](start-workflow.md) when bound to a workflow) |
| **4. Fill, AI autofill & sign** | Submitter | Open the form in **Fill out forms**, attach a receipt or quotation so **AI autofill** suggests field values, review every suggested value, add a handwritten signature, and click **Submit** |
| **5. Review & export** | Approver / Submitter | **Submitted** means the form was handed in — not yet **Approved**. If linked to a workflow, assigned reviewers decide in [Inbox & outbox](inbox.md). Authorized users can export **Word (.docx)**, **PDF**, or **JSON** |

---

## Step 1: Start a template in Design templates

Open **eForm Engine** in the left menu and switch to **Design templates**. You have three ways to start:

1. **+ New form** — Choose an existing extraction schema (for example `invoice` or `purchase_order`), enter a **Form name**, pick the **Form language** (`繁體中文` or `简体中文` for localized field labels), and create a blank canvas.
2. **Purchase request template** — Creates an editable two-page starter (`Purchase request & approval`) pre-loaded with auto-numbering, applicant & department fields, a line-item table with automatic HKD sum, quotation attachment, handwritten signature, and reviewer decision block.
3. **Import JSON** — Imports a portable `visiondoc.eform/1` template file as a new draft. Environment-specific permissions, workflow links, and folder mappings are cleared on import so you can review and re-bind them safely before publishing.

<figure class="shot">
  <img src="assets/eform-engine.png" alt="Design templates showing + New form, Purchase request template, and Import JSON">
  <figcaption>Starting a two-page purchase request draft from the built-in template.</figcaption>
</figure>

---

## Step 2: Upload a reference document & generate with AI

Inside the visual editor, the right-hand **AI Prompt** panel lets you turn an existing paper or Office form into editable VisionDoc controls without starting from scratch:

1. Click **Upload reference** and pick a genuine **PDF, DOCX, PNG, or JPG** (up to 20 MB and 20 pages; files are scanned automatically before conversion).
2. Or type plain-language instructions in the **AI Prompt** box (for example: *Create a vendor onboarding form with BR number, bank details, line items, and director signature*).
3. Click **Generate editable form**.
4. Inspect each generated control on the canvas — check its label, field type, required rule, extraction mapping, and placement.
5. Mark verified fields as **Confirmed**. By default, re-running AI preserves confirmed fields unless you explicitly tick **Replace all objects (confirmation required)**. AI never publishes a form automatically.

<figure class="shot">
  <img src="assets/eform-canvas.png" alt="eForm Engine visual canvas with Field library on the left, multi-page form in the center, and AI Prompt with Upload reference on the right">
  <figcaption>The visual editor: Field library on the left, multi-page canvas in the center, and AI Prompt / Upload reference on the right.</figcaption>
</figure>

---

## Step 3: Build with the Field library & top toolbar

Drag or click controls from the left **Field library** onto any page tab (`+` adds another page):

| Category | Controls & capabilities |
|---|---|
| **Basic fields** | **Text**, **Paragraph**, **Integer**, **Number**, **Currency** (with currency code and decimal precision), **Date**, **Date & time**, **Time** — marked `AI-ready` for automatic receipt/document extraction |
| **Formulas & numbering** | **Calculated / Formula** (authoritative server-recalculated totals, sums, and expressions) and **Auto-number / Reference** (atomic company reference numbers assigned on draft save or submission) |
| **Barcode & QR** | **Barcode / QR** — scan barcodes directly from a device camera, or render privacy-aware QR codes that respect field redaction rules |
| **Choices & lookups** | Single/multi-select lists, radio/checkbox collections, and mapped **Lookup sources** / workspace directories |
| **Layout & repeatable tables** | Multi-column **Data Grids** (`+ Row`) with column sums, repeatable rich form blocks with scoped attachments, nested cards, collapsible sections, and declarative show/hide field logic |
| **Files & signatures** | Scoped file/receipt uploaders, multi-stroke **handwritten signatures** with signer audit trail, and immutable **assigned reviewer decision** blocks |
| **Reusable snippets** | Save and reuse encrypted composite field groups (such as standard applicant headers or bank blocks) across templates |

Use the top toolbar to finish and verify the template:

- **Arrange in columns** — Automatically tidies overlapping controls into clean rows and columns. If two fields still overlap on the canvas, an overlap warning highlights them.
- **Undo / Redo & History** — Step backward or forward through canvas edits and inspect saved template revisions.
- **Data Mapping** — Map form controls to your workspace's extraction schema fields so uploaded documents can pre-fill the form and submitted values remain searchable.
- **Settings** — Set who can view or fill the form, choose the form timezone for date rules, and link an **Approval workflow** so submissions route automatically.
- **Preview** — Test filling, formulas, required rules, and conditional sections in an isolated sandbox without creating real submission records.
- **Save Draft** & **Publish** — Save work-in-progress revisions at any time, then click **Publish** when ready for staff.

---

## Step 4: Fill out a published form & export

1. Open **eForm Engine → Fill out forms** and click a published form (or start it directly from [Start workflow](start-workflow.md)).
2. Upload a receipt, quotation, or supporting PDF/image into the form's attachment control. VisionDoc runs OCR/extraction and offers **AI autofill** suggestions for mapped fields.
3. **Always verify AI suggestions** before accepting them, complete remaining required fields, and draw your handwritten signature if required.
4. Click **Save draft** to continue later, or **Submit** to finalize your record:
   - If the form is linked to an approval workflow, submitting creates an approval task in the assigned reviewer's **[Inbox & outbox](inbox.md)** and may send an email if notifications are enabled for that step.
   - Remember: **Submitted** means handed in; the record becomes **Approved** only after the workflow steps finish.
5. Open **Export as…** on a record or template to download:
   - **Word (.docx) or PDF** — Choose **Formal document (auto-paginated A4)** for clean multi-page tables with repeating headers and expandable long text, or **Follow Designer canvas positions** for fixed-coordinate form layouts.
   - **JSON** — Exports the portable `visiondoc.eform/1` definition or record data.

## Check a template before sharing

In **Design templates**, open the template and select **History**. Expand **Changes** to see added or removed fields, type changes and AI settings. Choose **Preview** for a read-only view of that revision.

Publishing a new revision invalidates existing guest links. See [Share a form with external respondents](eform-sharing.md) to issue a replacement and set an extraction allowance.
