# ClaudeGUIHost

Compact card presets for Claude's in-chat widgets. Claude sends a small data object
instead of a full HTML card, which cuts a card from about 1,500–2,000 output tokens to about 150–300.

## Use

```html
<div id="c"></div>
<script src="https://cdn.jsdelivr.net/gh/hamedserag/ClaudeGUIHost@COMMIT/cards.js"></script>
<script>Cards.render("pr", { title: "Fix login", subtitle: "repo · #12", badge: "Merged" }, "c")</script>
```

Replace `COMMIT` with a commit hash, for example `@8bf3421`. A hash never changes, while branch URLs
are cached by jsDelivr for up to 12 hours. After changing `cards.js`, point the skill at the new hash.

## Presets

`pr`, `status`, `metrics`, `checklist`, `compare`, `record`, `progress`, `alert`, `timeline`, `chart`.
A preset only sets the default icon and color. Every card accepts the same fields.

## Fields

| Field | Shape |
|---|---|
| `title`, `subtitle`, `icon`, `tone` | strings. `icon` is a Tabler name without `ti-`. `tone` is `good`, `bad`, `warn`, `info`, `pro` or `muted` |
| `badge` | `"text"` or `{text, tone}` |
| `text` | short paragraph |
| `stats` | `[{label, value, note?, tone?}]` (two-column tiles) |
| `rows` | `[{label, value, icon?, tone?}]` + `rowsTitle?` |
| `checks` | `[{text, ok?: true/false, state?: tone, note?, done?}]` + `checksTitle?` |
| `bars` | `[{label, value, max?, text?, tone?}]` + `barsTitle?` |
| `list` | `["item", ...]` + `listTitle?` |
| `timeline` | `[{title, when?, note?, done?, tone?}]` + `timelineTitle?` |
| `options` | `[{name, icon?, note?, pros?, cons?, recommended?: true or "label"}]` |
| `chart` | `{type: "bar" or "line", labels: [...], series: [{name, values: [...]}], title?, min?, max?, values?: false}` (up to 5 series) |
| `actions` | `[{label, prompt}]` (sends a chat message) or `[{label, url}]` |
| `summary` | screen-reader summary (defaults to `title`) |

All text is inserted with `textContent`, so data can't inject HTML. Colors use the chat's CSS
variables, so cards follow light and dark mode.

Keep this repo free of client or private data. It must be public for jsDelivr to serve it.
