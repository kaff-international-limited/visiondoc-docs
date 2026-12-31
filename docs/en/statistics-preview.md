<p class="kicker">Feature previews</p>

# Dashboard statistics and AI usage alerts

> **Preview** · These controls and alerts are part of the development version. Manual charts work without AI. AI features depend on the workspace settings.

## Build a chart you can check

Start with a count, then try a total. In **Dashboard → Statistics**, select **Add view**. Fill in the fields under the optional AI prompt. If automatic configuration fails, select **Use manual settings**.

| Setting | Count documents by type | Total invoices by supplier |
|---|---|---|
| **View Name** | Documents by type | Invoice totals by supplier |
| **Visibility** | Personal (Only me) | Personal (Only me) |
| **Chart Type** | Pie | Bar |
| **Extraction Schema** | All schemas | Your invoice schema |
| **Dimension** | `document_type` | The supplier field used by your schema |
| **Metric** | Document Count | Sum of Field (2D) |
| **Metric Field** | Leave unset | A numeric invoice total field |

1. Choose the values shown for one example. For the second example, check that the amounts are in the same currency. If needed, set **Filter Field**, **Condition** and **Value** to narrow the data.
2. Select **Create view** and check **Matched documents** against the files you expect. If no values appear, remove filters and check that the source field contains numbers.
3. Use **Edit view** and **Update view** to make changes. Choose **Public (Show to all)** only if you intend to share the view with the workspace. The owner or an administrator can edit or delete it.

## Ask about the chart

When available, choose **AI Prompt Configure**, describe the chart and select **Generate**. Check the proposed dimension, metric and filters before saving. Use **Summarize** or ask a follow-up question about the selected view. Manual configuration uses no AI tokens.

## Understand a usage alert

For a workspace with an AI token limit, active members may receive an email when combined usage reaches **50%** and **70%**. Each threshold is reported once per usage period. Check [AI token usage](ai-usage.md) to distinguish your own requests from company usage, or ask an administrator to review the allowance.
