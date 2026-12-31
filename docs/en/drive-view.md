<p class="kicker">Files</p>

# List, grid, and custom columns

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/05-ai-usage-and-drive-poster.png" src="../assets/tutorials-2026-12/05-ai-usage-and-drive.mp4"></video>
  <figcaption>Watch how Modify Column and field Extraction Accuracy % badges work in Drive</figcaption>
</figure>

Drive lets you browse any folder in **Grid View** (cards) or **List View** (table), save a default folder view, and add extracted document fields directly as table columns.

## Switch between List View and Grid View

Use the view menu in the top bar of **Drive** to toggle between **List View** and **Grid View**, or set your **Default folder view**.

## Customize columns with Modify Column

In **List View**, click **Modify Column** in the top toolbar to tailor which columns appear for the open folder:

1. **Add extracted schema fields** — Tick any field from your extraction schemas (such as `Invoice Number`, `Company Name`, `Total Amount`, or `Document Date`) to display extracted values right in the folder list.
2. **Reorder or hide columns** — Move columns up or down, or hide columns you do not need (`Name` always stays visible; hiding a column never deletes stored data).
3. **Standard metadata & Version** — Built-in columns include **Type**, **Tags**, **Creation Date**, **Created By**, **Last Updated By**, **Last Update Time**, **Version**, and **Size**. Wide tables scroll horizontally cleanly.
4. **Reset columns** — Restores the default columns at any time.

Column preferences are remembered per signed-in user, company, and folder. Extracted column values automatically respect file permissions and [PII / role masking](pii.md) (restricted values display `—`).

**Version** counts the original upload plus saved content revisions (replacement uploads, saved [Online Office editing](drive-online-editing.md) sessions, and version restores).

---

## Extraction Accuracy % badges on document fields

Double-click a file in Drive and click **View details** to inspect its preview alongside extracted **Fields**.

<figure class="shot">
  <img src="assets/drive-accuracy.png" alt="Document details showing extracted fields with emerald 85% Extraction Accuracy badges">
  <figcaption>Each extracted value displays a color-coded Extraction Accuracy % badge so reviewers know what to double-check first.</figcaption>
</figure>

Next to every populated extracted field label, VisionDoc displays a color-coded **Extraction Accuracy %** badge:

| Badge color | Accuracy score | How to use it |
|---|---|---|
| **Green** | **85% – 100%** | High-confidence OCR & schema match |
| **Amber** | **60% – 84%** | Moderate confidence — verify against the preview on the left |
| **Red** | **Below 60%** | Low confidence — inspect the original document carefully and click **Edit** if needed |

Manual edits (including editing multi-row **array / line-item tables**) apply immediately to the document and survive clicking **Re-extract fields**.

When you change the extraction schema and run **Re-extract fields**, old machine-generated values from the previous schema are cleared. Review the updated fields against the original, including any manual corrections.

To compare a saved copy with the current file, see [Compare and restore versions](drive-versions.md).
