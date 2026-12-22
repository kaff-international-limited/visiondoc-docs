<p class="kicker">Files · Drive</p>

# Online Office editing

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/09-drive-online-editing-poster.png" src="../assets/tutorials-2026-12/09-drive-online-editing.mp4"></video>
  <figcaption>Watch the updated Drive document inspection & online editing walkthrough</figcaption>
</figure>

When online editing is enabled for your company workspace, authorized users can edit Microsoft Office documents (`.docx`, `.xlsx`, `.pptx`) directly in the browser without downloading and re-uploading files.

## End-to-end flow

1. **Open the document for online editing** — In **Drive**, locate a supported Word, Excel, or PowerPoint file, right-click it (or open its preview/details drawer), and select **Edit online**.
2. **Edit in a dedicated VisionDoc tab** — VisionDoc opens the collaborative editor in a separate browser tab so your Drive folder stays open. Opening the same file again from that folder focuses your existing editor tab rather than creating a duplicate session for the same account. Other authorized colleagues can open the file at the same time to collaborate live.
3. **Close to save and create a new version** — Once the editor finishes loading, **Close** becomes active in the top VisionDoc editor bar. Click **Close** when you finish:
   - VisionDoc requests a final save from the editor and waits for confirmation before closing the tab.
   - If content changed, the document's **Version** count in Drive (and under the document's **Versions** tab) increments automatically.

## Permissions, locks, and safety rules

| Rule | How VisionDoc handles it |
|---|---|
| **Required permissions** | You need view/edit access to the file plus Drive write permission (`drive:write`) |
| **PII & Role Masking protection** | If your role is subject to [PII or role masking](pii.md) on that document, VisionDoc blocks unmasked online editing so restricted fields are never exposed in raw Office XML |
| **Export inside editor** | Direct local download/export inside the embedded editor chrome is disabled so workspace watermark and download policies cannot be bypassed |
| **Connection drop recovery** | If your network drops while editing, keep the tab open and reconnect. An inactive reservation expires after **5 minutes**; if saving fails, VisionDoc keeps the tab open so you can copy any unsaved text before reopening |
