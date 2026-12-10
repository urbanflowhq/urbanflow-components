---
"@urbanflow/registry": patch
---

AI approvals, questions, waiting banner and queue now match the updated Flow ↪ AI masters. No props changed; re-add the items to pick up the new layout.

- `ai-approval-card` (1.1.1): a decision record shows the tool name on one line and the outcome under it. "Auto" is a small grey tag. Two actions sit side by side; three or more stack full width. Diff lines use the chart-query mono style, and the file name and counts are plain text. No longer depends on `badge`.
- `ai-pending-banner` (1.1.1): "Waiting for you" and the detail sit on two lines.
- `ai-question-card` (1.1.1): 8px body padding. Option labels use header/xxsmall when they have a description or are selected, and "· Recommended" sits inline in the same style.
- `ai-message-queue` (1.1.1): queued messages sit in grey rows (4px apart, 12px left padding), the header reads as one label ("3 queued · after this run"), and the panel radius is 8px.
