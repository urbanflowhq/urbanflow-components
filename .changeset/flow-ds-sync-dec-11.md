---
"@urbanflow/registry": minor
---

Flow design-system sync, 11 Dec.

- `output-console` (1.1.0): light grey instead of dark. `Background/Light` panel, `Stroke/strong` line under the header, and `TextIcons/Primary` for the engine, Copy and output text. Status badges are unchanged. Re-add it.
- `icon-button`: secondary and ghost icons use `TextIcons/Primary` (ghost was `TextIcons/Secondary`), and `tone="critical"` / `tone="success"` now colour the icon red or green on every variant (ghost used to stay grey).
- `field` and `select`: focus shows only the blue focus ring (`shadow-focus`) on the light background; the border stays `Stroke/default` instead of turning blue.
- `file-row`: the selected row uses the black `Stroke/selected` ring, like Card, instead of the blue info ring.
