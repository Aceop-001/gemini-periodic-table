# Contributing to Gemini Periodic Table

Small, focused changes are easiest to review. For a bug report, include the affected view, browser, steps to reproduce, and what you expected to happen. A screenshot helps with layout and animation issues.

## Editing the app

Run `node server.cjs` from the repository root and open [the local table](http://127.0.0.1:4182/#table). Refresh after editing `index.html`. No package installation is required.

| Change | Where to edit | What to check |
| --- | --- | --- |
| Model profile | `library` in `index.html` | Cite a Google announcement. Keep release dates, comparisons, and suggested uses distinct. |
| Bundled workflow | `skills/<name>/SKILL.md` and the matching `library` entry | Compare the downloaded workflow with its repository copy. |
| Review | `posts` in `index.html` | Link to the public Reddit discussion or X post. Preserve the author's wording and context, including criticism. |
| Directory entry | `catalog` and `notes` in `index.html` | Match the entry title, check the upstream repository, and provide a specific example prompt. |

If a change affects the counts in the README, update them in the same pull request.

## Before opening a pull request

Test the views affected by your change.

- **Table** — Search by symbol or atomic number, filter unlocked elements, and open a model profile. Check that the element returns to the correct position when you clear the filter.
- **Reviews** — Check that a tile expands on keyboard focus and links to the cited discussion.
- **Skills** — Search for an entry, switch between Gemini CLI and Antigravity, and verify the copied text.
- **Appearance** — Check narrow and wide screens, light and dark themes, and reduced motion. Keep the core interface usable offline.

Summarize the change and the checks you ran. Include a screenshot for visible changes and a source link for factual corrections.
