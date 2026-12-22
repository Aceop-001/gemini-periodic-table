# Gemini Periodic Table

Explore Gemini models through the periodic table. Pick an element to compare models, try a task-specific prompt, or download a reusable `SKILL.md` file.

[Live website](https://gemini-periodic-table.vercel.app/) · [Screenshots](#screenshots) · [Quick start](#quick-start) · [Model workflows](#model-workflows) · [Community reviews](#community-reviews) · [Skills directory](#skills-directory) · [Legal & credits](https://gemini-periodic-table.vercel.app/#legal)

[![Gemini Periodic Table in the Day theme, showing five unlocked elements and the color-coded element families](assets/Gemini-Day-4K.png)](assets/Gemini-Day-4K.png)

[Download the full-resolution preview (3840 × 2160)](https://raw.githubusercontent.com/Aceop-001/gemini-periodic-table/main/assets/Gemini-Day-4K.png)

## Screenshots

| Rose | Blue Moon |
| --- | --- |
| [![Rose table with red blossoms and the calico kitten](assets/rose.jpg)](assets/rose.jpg) | [![Blue Moon table with a headphone-wearing kitten](assets/blue-moon.jpg)](assets/blue-moon.jpg) |
| **Skills directory** | **Community reviews** |
| [![Day theme showing Gemini and design resources](assets/skills.jpg)](assets/skills.jpg) | [![Night theme showing the review wall](assets/reviews.jpg)](assets/reviews.jpg) |

## Quick start

**Open it directly.** [Download the repository](https://github.com/Aceop-001/gemini-periodic-table/archive/refs/heads/main.zip), extract the archive, and open `index.html` in a browser. The app runs without a build step, package installation, or API key.

**Run a local server.** With Git and Node.js installed, run the following commands.

```sh
git clone https://github.com/Aceop-001/gemini-periodic-table.git
cd gemini-periodic-table
node server.cjs
```

Open [the table](http://127.0.0.1:4182/#table), [reviews](http://127.0.0.1:4182/#reviews), or [skills](http://127.0.0.1:4182/#skills). On Windows, `start.cmd` launches the same server and opens the table.

The pink record pauses or resumes the four-track loop. The button beside it skips to the next song. If your browser blocks autoplay, click the record or interact with the page to start playback.

## Model workflows

Choose **Unlocked** to highlight the five elements with model profiles. Open a profile and select **Compare** to see the trade-offs, or **Try a skill** to copy a prompt or save the workflow.

| Element | Example task | Bundled workflow |
| --- | --- | --- |
| Hydrogen (H) | Implement a small change and test it | [Patch sprint](skills/patch-sprint/SKILL.md) |
| Helium (He) | Extract owners and deadlines from a batch of notes | [Inbox to actions](skills/inbox-to-actions/SKILL.md) |
| Carbon (C) | Reproduce a regression and narrow down its cause | [Regression tracker](skills/regression-tracker/SKILL.md) |
| Neon (Ne) | Check a written claim against a chart or spreadsheet | [Chart fact-checker](skills/chart-fact-checker/SKILL.md) |
| Argon (Ar) | Compare a screenshot with a design reference | [Layout detective](skills/layout-detective/SKILL.md) |

The model profiles link to Google announcements. The workflow pairings are suggestions from this project. Selecting a locked element saves your prediction for the next model on this device.

## Community reviews

The review wall cycles through 102 curated excerpts from Reddit and X. Hover over a tile or focus it with the keyboard to pause its row and read the excerpt. Follow the link for the original discussion.

The collection includes praise, criticism, and mixed experiences. It is a manually selected snapshot, so it cannot establish overall user sentiment or model performance.

## Skills directory

Search 42 resources across Gemini, design, motion, 3D, video, and vector graphics. Open a guide, select **Gemini CLI** or **Antigravity**, and copy the setup command or example prompt.

The directory links to external repositories. Check each project's prerequisites, license, and installation instructions before running a command. The five workflows in [`skills/`](skills/) are included locally.

## How it works

- [`index.html`](index.html) contains the interface, CSS, JavaScript, SVG artwork, model data, reviews, and skill guides. The app uses hash routes, so each view can be bookmarked.
- [`server.cjs`](server.cjs) serves the app locally on port `4182`. Vercel runs [`build.cjs`](build.cjs) to copy the page and audio into `dist/`.
- The app stores your theme and prediction in browser local storage. Day, Blue Moon, Rose, and Night are available offline. External links and third-party downloads require a connection.
- The interface respects the system's reduced-motion preference.

## Music credits

These unofficial edits are listed in playback order. Each link opens the editor’s YouTube upload.

| Track | Artist | Editor |
| --- | --- | --- |
| Cupid | FIFTY FIFTY | [EveCity](https://youtu.be/RoHkRfQ-CQk) |
| NOT CUTE ANYMORE | ILLIT | [wr1te](https://youtu.be/8xL2HtngE9Y) |
| Safari | Serena | [Siutezy](https://youtu.be/8_8dYq_J7RI) |
| Parano | Frozy ft. DDB | [HanEditx](https://youtu.be/IlwQet8uZYQ) |

This repository grants no license to reuse the audio. Do not redistribute these files or include them in another deployment without permission or a legal basis for doing so. See [Legal & credits](https://gemini-periodic-table.vercel.app/#legal) for corrections and removal requests.

## Contributing

[Report a bug or suggest a correction](https://github.com/Aceop-001/gemini-periodic-table/issues/new). For changes to profiles, reviews, or skills, see the [contribution guide](CONTRIBUTING.md).

---

An independent, non-commercial project by [Aceop-001](https://github.com/Aceop-001), unaffiliated with Google. Reddit and X icons are from [Simple Icons](https://simpleicons.org/). Third-party brands, music and quoted material belong to their respective owners. See [Legal & credits](https://gemini-periodic-table.vercel.app/#legal) for music credits and removal requests.
