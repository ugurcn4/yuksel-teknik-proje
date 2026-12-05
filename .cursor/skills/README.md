# Project skills

Installed locally for this repository only (fetched 2026-12-05 from upstream `HEAD`). Each skill folder keeps its original structure and licence.

| Skill | Source | License |
| --- | --- | --- |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Apache-2.0 (`LICENSE.txt`) |
| `hallmark` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) `skills/hallmark` | MIT (`LICENSE`) |
| `emil-design-eng`, `animate`, `review-animations`, `choreograph`, `animation-performance`, `remove-animations`, `fix-layout-shift`, `break-ui`, `learn-taste` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT (repo `LICENSE` copied into each folder) |

Local modifications:

- `hallmark/scripts/install.mjs` and `hallmark/scripts/install-hook.mjs` removed: they write to `~/.claude`, `~/.agents` and `~/.config`.

Some Emil skills mention sibling skills that were not installed (`improve-animations`, `find-animation-opportunities`, `pick-ui-library`, `animate-expo`); those references are informational only.
