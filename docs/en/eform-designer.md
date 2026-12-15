<p class="kicker">Workflow · Beta</p>

# E-form designer <span class="badge-beta">Beta</span>

<div class="beta-note">
  <strong>Beta feature — two form tools in VisionDoc.</strong>
  <strong>E-form designer (Beta)</strong> (under <code>Workflow → E-Form Designer</code>) builds quick, single-card web forms that you share via a public link or email invite for external responses and CSV/Excel download.
  If you need multi-page visual layout, uploading a reference PDF/DOCX to generate editable fields, formulas, line-item tables, AI autofill from receipts, handwritten signatures, or workflow-bound approvals, use <a href="eform-engine.html"><strong>eForm Engine (Beta)</strong></a> instead.
</div>

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/17-eform-designer.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/17-eform-designer.mp4?v=20261116"></video>
  <figcaption>Watch the quick share-link E-form designer overview. For the multi-page visual studio, see <a href="eform-engine.html">eForm Engine (Beta)</a>.</figcaption>
</figure>

**E-form designer** builds a simple questionnaire or intake form and shares it with people outside or inside your company. You do not write code. The page title is **Form Designer**, and the subtitle reads **Build no-code forms with a live preview**.

<figure class="shot">
  <img src="assets/eform-designer.png" alt="Form Designer inside the VisionDoc console showing AI form builder, New form, Live preview, and saved Forms with Search and Collapse form">
  <figcaption>Form Designer with AI form builder, New form, Live preview, and saved Forms below.</figcaption>
</figure>

## End-to-end flow

1. **Generate or add questions** — Describe your form in one sentence in **AI form builder** and click **Generate with AI**, or add questions manually in **New form**.
2. **Check Live preview & save** — Verify labels, field types, and `required` checkboxes in **Live preview**, then click **Create form**.
3. **Share via link or AI-drafted email** — Filter saved forms via **Search by name, key or description**, then click **Create share link** to copy a public URL or send an email invitation (**Draft with AI** writes the invite message for you). Guests do not need a VisionDoc account.
4. **Export responses** — Click **View responses** to inspect who answered and when, or click **Download CSV / Excel**.

## New form controls

| Box | What it is |
|---|---|
| **Key** | Unique identifier of the form, such as `contract_review_v1` |
| **Form name** | Display title respondents see, such as `AP payment voucher` |
| **Description** | Optional helper text under the title |
| **Field label & Type** | Question prompt and answer format: `text`, `textarea`, `number`, `date`, `select` (comma-separated options such as `HKD, USD, EUR`), `checkbox`, or `image` |
| **required / ↑ ↓ / Add field** | Mark required questions, reorder rows, or append more questions |
| **Create form** | Saves the form (requires a key, a name, and at least one question) |

## Saved forms & responses

Use **Search by name, key or description** to locate a form quickly, or click **Collapse form** to fold long field lists. Each saved form offers **Create share link** (with **Draft with AI** email invitations), **View responses** (with **Download CSV / Excel**), and **✕** (delete form).
