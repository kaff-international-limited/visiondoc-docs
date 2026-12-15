<p class="kicker">Files</p>

# Drive

<figure class="watch">
  <video controls preload="none" playsinline poster="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/posters/04-drive.jpg?v=20261116" src="https://visiondoc-tutorials.s3.ap-southeast-1.amazonaws.com/videos/04-drive.mp4?v=20261116"></video>
  <figcaption>Watch the Drive overview video</figcaption>
</figure>

**Drive** (**Folder** in the left menu) is where your company stores, organizes, previews, and edits documents. You land in **Home**, with built-in folders for **Invoice**, **Quotation**, **Sales Order**, and **Rubbish Bin**.

<figure class="shot">
  <img src="assets/drive.png" alt="Drive Home in List View showing the left folder tree, top toolbar with Modify Column, and the file selection action bar">
  <figcaption>Drive Home in List View with one document selected, showing both the top folder toolbar and the selection action bar.</figcaption>
</figure>

## Top toolbar

| Control | What it does |
|---|---|
| **Magnifying glass** | [Filter](drive-filter.md) the open folder by filename |
| **Default folder view / List View / Grid View** | Switch between table and card view, or save your default — see [List, grid, and custom columns](drive-view.md) |
| **Modify Column** | Add extracted schema fields (plus `Version`, `Created By`, etc.) directly as columns — see [List, grid, and custom columns](drive-view.md) |
| **Type** | Sort items by file type — see [Type](drive-sort.md) |
| **Paste** | Paste copied or cut items into the current folder — see [Paste](drive-paste.md) |
| **Add folder** | Create subfolders inside `Invoice`, `Quotation`, or `Sales Order` |
| **Reports** | Build and export folder field reports — see [Reports](drive-reports.md) |
| **Drop-off link** | Create a guest upload link for this folder — see [Drop-off link](drive-dropoff.md) and [Share management](share-management.md) |
| **Upload folder / Upload files** | Upload whole folders or individual documents — see [Upload folder](drive-upload-folder.md) and [Upload files](drive-upload.md) |

## Selection bar & right-click actions

Tick a file's checkbox (or **right-click** any folder or file) to access document actions:

| Action | What it does |
|---|---|
| **View details & Extraction Accuracy %** | Double-click a file and click **View details** to inspect extracted fields with color-coded **[Extraction Accuracy % badges](drive-view.md)**, **Versions**, **Workflow**, **Audit**, and **Share** |
| **Edit online** | Collaboratively edit `.docx`, `.xlsx`, and `.pptx` files in a browser tab — see **[Online Office editing](drive-online-editing.md)** |
| **Convert to PDF / Convert to Office** | Convert an Office file to PDF (or convert a PDF into an editable Office file) right inside the folder |
| **Trigger** *(Admin, right-click)* | Create a folder- or file-scoped **[Triggering Rule](rules.md)** with AI-drafted branded email reminders |
| **Keep period** *(Admin, right-click)* | Configure retention or accept AI keep-period suggestions — see **[Retention](retention.md)** |
| **Copy / Move to… / Paste** | Copy or relocate files across folders |
| **Delete** | Moves deleted files into **Rubbish Bin** after confirmation (system folders `Home`, `Invoice`, `Quotation`, and `Sales Order` cannot be deleted) |
| **Rename / Rename with AI** | Rename one item, or select two or more processed files to batch-suggest names via **Rename with AI** |
| **Download / Export ▾** | Download the file (subject to [Watermark](watermark.md) and [PII masking](pii.md)) or export extracted fields to **CSV** / **Excel** |
| **Permissions / Re-read folder / Ask about these** | Edit folder/file ACLs, re-run OCR/extraction on a folder, or send selected files to **Ask** |
