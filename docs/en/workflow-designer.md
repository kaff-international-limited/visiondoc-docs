<p class="kicker">Workflow · Beta</p>

# Workflow designer <span class="badge-beta">Beta</span>

<div class="beta-note">
  <strong>Beta feature.</strong> The visual node-graph <strong>Workflow designer (Beta)</strong> lets workspace administrators (<code>settings:edit</code>) design, test, publish, and reserve multi-step approval and document-processing flows without writing code. Review recipient assignments and run a <strong>Trial run</strong> before publishing a new flow to your team.
</div>

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/02-workflow-designer-poster.png" src="../assets/tutorials-2026-12/02-workflow-designer.mp4"></video>
  <figcaption>Watch how Workflow designer (Beta) works — managing Published and Reserved workflows, editing steps on the visual canvas, running a Trial run, binding an eForm, and launching from Start Workflow.</figcaption>
</figure>

Open **Workflow → Workflow Designer** in the left menu. At the top right, two views let you switch between managing live workflows (**Workflow list**) and building or editing a flow graph (**Designer**).

---

## End-to-end flow: how a workflow moves from design to approval

| Stage | Where | What happens |
|---|---|---|
| **1. Build or AI-draft the graph** | **Workflow Designer → Designer** | Drag steps from the **Step library** onto the canvas (or describe the flow in **Design assistant**) and connect **Start → Steps → End** |
| **2. Assign recipients & reminders** | **Step settings** (right panel) | Pick who acts at each step (**Role**, **Specific user**, **Group**, **Title**, or **External signer email**), turn on automatic email notifications, and set overdue reminder days |
| **3. Test with Trial run** | **Trial run** | Evaluate sample JSON field values against your conditions and steps before publishing |
| **4. Optionally bind an eForm & Publish** | **Publish…** | Link a published [eForm Engine (Beta)](eform-engine.md) template (`eform_id`) or keep it as a document approval flow, add a description, and publish |
| **5. Start or Reserve** | **Start Workflow** or **Workflow list** | Team members launch published flows from **[Start workflow](start-workflow.md)** (or admins click **Start workflow** right on the card). Clicking **Reserve** parks a published workflow into the **Reserved** tab without losing its graph |
| **6. Approve, sign, withdraw, or archive** | **[Inbox & outbox](inbox.md)** & **[Signing](signing.md)** | Internal assignees receive a branded email and approve/return in **Inbox & outbox**; external signers receive an e-sign link. Submitters can **Withdraw** pending requests |

---

## 1. Workflow list: Published vs Reserved tabs

**Workflow list** organizes all company workflows into two tabs:

<figure class="shot">
  <img src="assets/workflow-reserved.png" alt="Workflow Designer list view showing Published and Reserved tabs, with Start workflow, Reserve, and Delete buttons on each card">
  <figcaption>Workflow list showing Published (16) and Reserved (0), with Start workflow, Reserve, and Delete on each card.</figcaption>
</figure>

| Control | What it does |
|---|---|
| **Published (N)** | Active workflows that people can launch from **[Start workflow](start-workflow.md)** |
| **Reserved (N)** | Drafts and parked workflows that are hidden from **Start workflow** while you revise or hold them |
| **+ New workflow** | Opens a fresh **Start → Approval → End** graph in the visual **Designer** |
| **Start workflow** *(on a card)* | Immediately launches that published workflow — either opening its linked eForm or opening the **Start workflow** file-attachment dialog |
| **Reserve** *(on a card)* | Unpublishes the workflow from **Start workflow** and moves its full editable graph into the **Reserved** tab so you can update and re-publish it later |
| **Delete** | Permanently removes the published workflow or reserved draft after confirmation |

---

## 2. Visual Designer canvas & Step library

Switch to **Designer** at the top right to build or edit a workflow visually.

<figure class="shot">
  <img src="assets/workflow-designer.png" alt="Visual Workflow Designer canvas with Step library on the left, Start to Role approval to End nodes in the center, and Step settings on the right">
  <figcaption>The visual canvas: drag steps onto connector arrows in the center, and configure recipients and email reminders on the right.</figcaption>
</figure>

Drag any step category from the left **Step library** and drop it onto a connector arrow between nodes (or click **Fit workflow** / **Zoom** to adjust the view):

| Step library group | Examples of what you can place |
|---|---|
| **Lifecycle** | **Start** and **End** flow boundaries |
| **Conditions** | Branch the path by matching an AI prompt, extracted field value, amount threshold, or filename |
| **Checks** | Verify required fields or run an AI compliance check before routing to an approver |
| **Approvals & signatures** | **Role approval**, multi-type internal review/return, or external e-signature step |
| **Task assignment** | Assign an owner or set a stage deadline |
| **Document processing** | Map form fields or rename the attached document automatically |
| **Delivery & notifications** | File approved documents into a VisionDoc Drive folder or copy to a shared folder |
| **Data & records** | Split instalments or prepare accounting ledger entries |

Prefer starting from plain English or Chinese? Click **✨ Design assistant** in the top bar, describe your approval rules (for example: *Invoices over HKD 50,000 go to Department Head, then Finance, then Managing Director*), review the proposed graph, and apply it to the canvas.

---

## 3. Step settings: multi-type recipients & automatic emails

Click any approval node on the canvas to open **Step settings** on the right:

- **Step name** — Clear stage title shown to submitters and reviewers in **Inbox & outbox** (such as `Department Head Review` or `Finance Approval`).
- **Recipient type & Assigned recipient** — Route each step precisely to:
  - **Role** (`compliance`, `admin`, `uploader`, or a custom role from [People & access](people.md))
  - **User** (a specific named account in your company)
  - **Group** (any member of a configured department/team group)
  - **Title** (people holding a configured job title, such as `Department Head` or `Finance Manager`)
  - **External email** (sends a guest e-signature link — no VisionDoc account needed)
- **Email & Overdue Reminder**:
  - Tick **Send email to assigned recipient** so VisionDoc automatically sends a branded HTML notification email as soon as the workflow reaches that step. (Recipients can mute non-security reminder emails at any time via the one-click button in the email footer.)
  - Set **Remind if no action after (days, 0 = off)** to send automatic follow-up reminders when a stage stays pending past your SLA.

---

## 4. Trial run, eForm binding, and Publish

Before making a workflow live for the company:

1. Click **Trial run** in the top bar (or **Test this step** inside **Step settings**). Edit the sample JSON payload (such as `amount`, `department`, or `document_type`) and run the evaluation to verify which branch and approvers fire.
2. Click **Save draft** to store your revision in **Reserved** (`v1`, `v2`, …) with its own shareable draft URL.
3. Click **Publish…** when ready:
   - Enter the **Display name** and optional **Description** shown on **[Start workflow](start-workflow.md)** cards.
   - *(Optional)* Select a published form under **Linked eForm** (`eform_id`). When an eForm is bound, clicking this workflow in **Start workflow** opens that eForm directly and routes every submission into Step 1 of your workflow.
   - Confirm **Publish**. Your workflow immediately appears under **Published** and on the **[Start workflow](start-workflow.md)** launcher.
