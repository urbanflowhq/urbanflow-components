---
"@urbanflow/icons": minor
"@urbanflow/registry": minor
---

Flow masters from the 9 Dec design-system sync.

Icons: added 17 icons drawn from Tabler at a 1.67px stroke, so apps can stop importing them from Lucide: `GripVerticalIcon`, `PointerIcon`, `FolderIcon`, `FolderOpenIcon`, `FileIcon`, `FileTextIcon`, `FileCodeIcon`, `ExternalLinkIcon`, `WindIcon`, `SunIcon`, `TerminalIcon`, `PrinterIcon`, `PauseIcon`, `MapPinIcon`, `CircleOffIcon`, `CircleDotIcon` and `BoxIcon`. Lucide replacements: `GripVertical`, `MousePointer2`, `Folder`, `FolderOpen`, `File`, `FileText`, `FileCode`, `ExternalLink`, `Wind`, `Sun`, `SquareTerminal`, `Printer`, `Pause`, `MapPin`, `CircleSlash`, `CircleDot`, `Box`. For Lucide `Workflow` use `ParameterIcon`; for `TableOfContents` use `ListIcon`.

`FloorIcon` now draws the same box as `BoxIcon` (Figma retired the old floor drawing). The name stays, so nothing breaks; use `BoxIcon` in new code.

Registry:

- `badge`: new `type="critical-light"` (red text on the light red background), the critical match for `success`. Use it for failed or regressed values.
- `spinner` (1.1.0): new `size` prop, `14 | 16 | 20 | 24 | 32` (default 16), with the ring thickness from Figma. Replaces `className="size-…"` overrides.
- `send-button`: now 24px and black (was 28px and blue), with the Flow hover, focus and disabled states, and a new `stop` prop that shows the Stop control while the AI is generating. Re-add it.
- `ai-prompt-input` (1.2.1): Send / Stop is now the `send-button`. Re-add it.
- `view-comment`: the reply box sends with `send-button`. Re-add it.
