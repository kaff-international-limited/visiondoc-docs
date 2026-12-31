<p class="kicker">Workspace</p>

# Security Centre and signature verification

To check a file someone sent you, start with **Document security**. To review the whole workspace, ask someone with permission to edit workspace settings to open **Security Centre**.

## Check a signed file

1. In **Folder**, double-click the file and expand **Document security** above the preview.
2. Under **Latest completed signature**, check the signing date and select **Verify signature**. Wait for the result and the check time. Use **Verify again** to repeat the check.
3. Match the result to the next step below.

| Result | What to do |
|---|---|
| **Verified** | The file matches the evidence covered by the platform seal. Check the signer's identity separately if required. |
| **Archive attestation verified** | Record the date the attestation was added. It covers the evidence preserved from that later date onward. |
| Pending, no seal or no completed request | Run verification if available. Otherwise review the [signing request](signing.md) or ask the sender for the completed copy. |
| File or evidence inconsistent | Pause approval and check the file version with the sender. |
| Untrusted key or unreadable file | Ask an administrator to check the trusted keys or restore access, then verify again. |

**Archived versions** shows the number of versions with encryption and fingerprints. Version history alone cannot tell you how the current file is stored.

## Check a workspace

Open **Settings → Protection → Security Centre**. The initial figures count records held by this workspace. **Version encryption** and **SHA3-384 fingerprints** count archived versions. **Platform seals** counts completed signing requests with a recorded seal.

Select **Verify workspace**. The check reads files and records without changing them. In a large workspace it can take several minutes. If another check is running, retry later.

| Check | What the result covers |
|---|---|
| Encrypted versions with valid fingerprints | Archived versions that could be decrypted and checked |
| Completed signatures and copies | Completed requests and the evidence kept with them |
| File fingerprints | File contents only |
| Wrapped eForm data keys | Protection of keys used for form data |
| Audit receipts | Receipts and the continuity of the receipt chain |
| Completed workflow tasks | Records of finished workflow steps |

Read each result as **verified / total at check time**. A dash means there were no items in that category. Follow up on **To review** and note any **Added later** entries. For example, 19 of 20 means one record needs review even if every server key shows **Configured**.

**100% target** describes requirements for new archived versions and completed signatures when mandatory protection is on. Older items can still need review. Use the dated results for any coverage report.
