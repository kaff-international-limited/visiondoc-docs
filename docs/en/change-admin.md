<p class="kicker">Workspace</p>

# Change the admin

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/13-audit-and-people-poster.png" src="../assets/tutorials-2026-12/13-audit-and-people.mp4"></video>
  <figcaption>Watch the updated People & Access management walkthrough</figcaption>
</figure>

**Change the admin** grants someone the **Admin** role, or transfers administration to another colleague, on **People & Access**. Existing passwords stay unchanged.

1. Sign in at **[https://app.visiondoc.ai](https://app.visiondoc.ai)** as an **Admin** and open **Workspace → People & Access**.
2. Locate the person's row (or click **Add person** at the top right if they do not have an account yet).
3. Open the **Role** dropdown on their row. Built-in roles are **Admin**, **Compliance**, and **Uploader** (followed by any **Custom Roles**).
4. Choose **Admin** and click **Save** next to the dropdown (**Save** activates once the selected role differs from the current one).

VisionDoc signs that person out so their new permissions take effect cleanly on their next sign-in (`Role saved. The user must sign in again for their new access.`).

<figure class="shot">
  <img src="assets/change-admin.png" alt="People & Access table showing Role dropdowns, Save buttons, Named status, Info, Quota Config, Reset password, and Delete buttons">
  <figcaption>Select Admin in the Role column and click Save on that person's row.</figcaption>
</figure>

## Hand the company over to a new admin

**Always make the new person an `Admin` and click `Save` BEFORE changing your own role.**

- When you demote your own row from `Admin` and click **Save**, VisionDoc signs you out immediately.
- VisionDoc does not keep a hidden spare admin — if the last **Admin** changes themselves to **Uploader**, nobody left in the workspace will be able to manage roles.

## Important distinctions

- **Role vs Named seat** — Changing someone's role does not consume an extra seat. Only accounts ticked as **Named** can sign in (for example, **Starter** includes 2 Named seats and **Advance** includes 5 Named seats). You cannot untick **Named** on yourself.
- **Role vs Delete** — Clicking **Delete** on a row deactivates that account's sign-in (preserving audit history, and recoverable via **Show removed users → Restore**). Use **Role + Save** when you only want to change admin rights while keeping the person active.
- **Passwords** — Changing roles leaves the user's password intact. Use **Reset password** only when someone needs an admin-issued temporary password (or tell them to use **Forgot Password** on the [Sign in](sign-in.md) page).
