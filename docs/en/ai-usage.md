<p class="kicker">Overview · Dashboard</p>

# AI token usage

<figure class="watch">
  <video controls preload="none" playsinline poster="../assets/tutorials-2026-12/05-ai-usage-and-drive-poster.png" src="../assets/tutorials-2026-12/05-ai-usage-and-drive.mp4"></video>
  <figcaption>Watch how to open AI token usage from the Dashboard, switch between Personal and Platform Usage, and inspect Drive custom columns and field extraction accuracy badges.</figcaption>
</figure>

**AI token usage** shows where AI tokens are spent across your workspace and lets you audit recent AI requests by feature, document, user, and date.

Open **Dashboard**, find **Estimated AI Token Used**, and click **View usage** (or visit `/usage` directly).

<figure class="shot">
  <img src="assets/ai-usage.png" alt="Usage page showing Personal Usage and Platform Usage tabs, token summary cards, AI Token Distribution by Application Type, and Recent Usage filters">
  <figcaption>The Usage page breaks down input and output tokens by AI application type and lists recent requests.</figcaption>
</figure>

## Personal Usage vs Platform Usage

- **Personal Usage** — Shows your own AI requests and token breakdown. Available to every signed-in user.
- **Platform Usage** — See AI consumption and requests across your company. This tab requires [View platform AI usage](permissions.md) (`usage:view_platform`).

## Token summary & pie chart breakdown

Across the top, three summary cards report:

| Metric | What it counts |
|---|---|
| **Estimated AI Token Used** | Combined input + output tokens (against your plan allowance if configured) and total AI request count |
| **Input Token** | Prompt instructions and document context sent to the model |
| **Total Output Token** | Generated AI answers, OCR text, structured extraction fields, and drafted forms/rules |

Below the summary, **AI Token Distribution by Application Type** renders an interactive pie chart and legend across VisionDoc's AI features:

- **AskAI** — Questions and document summaries via the **Ask** assistant
- **AI OCR** — Document reading, field extraction, and re-extraction
- **AI Voice Analysis** — Meeting and audio transcription/analysis
- **eForm** — Reference-form generation and AI autofill in [eForm Engine (Beta)](eform-engine.md)
- **Workflow** — AI workflow generation in [Workflow designer (Beta)](workflow-designer.md)
- **Rule** — Plain-language rule generation and **AI Draft Reminder** in [Rules & triggers](rules.md)
- **Role Masking** & **Sales Pitch** — AI-assisted redaction and presentation generation

Hover any slice to inspect its exact token share, or **click a slice (or legend card)** to filter the **Recent Usage** table below to that single application type. Click **Show all types** / **Clear filters** to reset.

## Filter recent activity

In **Recent Usage**, narrow down individual AI calls using:

- **Usage type** (`All types` or a specific AI feature)
- **From date** and **To date**
- **Apply to** (filter by target filename, form, or workflow)
- **User** *(in Platform Usage)* — inspect requests from a specific colleague

**Preview** · [Dashboard statistics and AI usage alerts](statistics-preview.md)
