# [![Gemini Periodic Table — an interactive field guide with a calico kitten and five unlocked elements](assets/field-guide.png)](https://gemini-periodic-table.vercel.app/)

<p align="center">
  <strong><a href="https://gemini-periodic-table.vercel.app/">Open the table</a></strong> &nbsp; · &nbsp;
  <a href="https://gemini-periodic-table.vercel.app/#solar">Solar System</a> &nbsp; · &nbsp;
  <a href="https://gemini-periodic-table.vercel.app/#skills">Browse skills</a> &nbsp; · &nbsp;
  <a href="https://gemini-periodic-table.vercel.app/#reviews">Read reviews</a> &nbsp; · &nbsp;
  <a href="#quick-start">Run locally</a> &nbsp; · &nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

What do Hydrogen, Helium, Carbon, Neon and Argon have in common? On this table, each opens a Gemini model profile with a release history, a comparison and a practical task to try.

**Start with Carbon.** Open **Compare** to see how it differs from nearby releases. Then choose **Try a skill** to turn a bug report into a reproducible test. Copy the prompt or download the [Regression tracker](skills/regression-tracker/SKILL.md) workflow.

Pick any locked element to save your guess for the next model. The prediction stays in your browser. The kitten keeps you company while you decide.

## Screenshots

| Day | Night |
| :---: | :---: |
| [![Day garden with pink gingham and a calico kitten](assets/day.jpg)](assets/day.jpg) | [![Night table with violet tiles and a sleepy kitten](assets/night.jpg)](assets/night.jpg) |
| **Rose** | **Blue Moon** |
| [![Rose table with red blossoms and the calico kitten](assets/rose.jpg)](assets/rose.jpg) | [![Blue Moon table with a headphone-wearing kitten](assets/blue-moon.jpg)](assets/blue-moon.jpg) |
| **Skills directory** | **Community reviews** |
| [![Day theme showing Gemini and design resources](assets/skills.jpg)](assets/skills.jpg) | [![Night theme showing the review wall](assets/reviews.jpg)](assets/reviews.jpg) |

<p align="center"><a href="https://raw.githubusercontent.com/Aceop-001/gemini-periodic-table/main/assets/Gemini-Day-4K.png">Download the Day artwork in 4K</a> &nbsp; · &nbsp; 3840 × 2160</p>

### Gemini Solar System

[![Illustrated elements and five model badges orbit the Gemini sparkle](assets/solar.jpg)](https://gemini-periodic-table.vercel.app/#solar)

All 118 elements travel around the Gemini sparkle on seven orbits. The five unlocked models wear Gemini badges. The other elements appear as illustrated charms. Their orbits are decorative and do not represent atomic structure.

Drag sideways to rotate the system or vertically to change the viewing angle. Pinch or scroll to zoom. Select a charm or search by name, symbol or atomic number, then choose **Explore** to open its profile. Tap empty sky for a shooting star.

Use the arrow keys with the sky focused to step through elements in atomic number order. Press **Enter** to open an element and **Escape** to return. With reduced motion enabled, **Back** and **Forward** turn the orbits one step at a time.

### On your phone

| Element grid | Skills | Reviews |
| :---: | :---: | :---: |
| [![Phone grid showing all five unlocked elements](assets/mobile-table.jpg)](assets/mobile-table.jpg) | [![Search and install controls on a phone](assets/mobile-skills.jpg)](assets/mobile-skills.jpg) | [![Scrolling review tiles on a phone](assets/mobile-reviews.jpg)](assets/mobile-reviews.jpg) |

**Grid** arranges elements by atomic number. Swipe across it to cycle through **All**, **Unlocked** and **Locked**, or search by name, symbol or number. Switch to **Table** and swipe sideways to glide across the traditional groups and periods. Touch the table to stop the glide.

Swipe a review row in either direction. It glides when you lift your finger, then eases back into the rightward loop. Tap a review once to expand it and again to open the source. With reduced motion enabled, the reviews appear in a scrollable list with direct links.

## Meet the calico

Switch themes to change the kitten’s outfit and expression. Click the kitten for a shower of hearts, or use **Tab** to focus it and press **Enter** or **Space**. The table also follows your device’s reduced-motion setting.

The pink record pauses or resumes the [four-track playlist](#music-credits). The button beside it skips to the next song. If your browser blocks autoplay, click the record to start listening.

## Quick start

**Open it directly.** [Download the repository](https://github.com/Aceop-001/gemini-periodic-table/archive/refs/heads/main.zip), extract the archive, and open `index.html` in a browser. The app runs without a build step, package installation, or API key.

**Run a local server.** With Git and Node.js installed, run the following commands.

```sh
git clone https://github.com/Aceop-001/gemini-periodic-table.git
cd gemini-periodic-table
node server.cjs
```

Open [the table](http://127.0.0.1:4182/#table), [reviews](http://127.0.0.1:4182/#reviews), or [skills](http://127.0.0.1:4182/#skills). On Windows, `start.cmd` launches the same server and opens the table.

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

The review wall cycles through 102 curated excerpts from Reddit and X. Drag a row with the mouse or scroll horizontally on a trackpad. Hover over a tile or focus it with the keyboard to pause its row and read the excerpt. Follow the link for the original discussion.

The collection includes praise, criticism, and mixed experiences. It is a manually selected snapshot, so it cannot establish overall user sentiment or model performance.

## Skills directory

Search 42 resources across Gemini, design, motion, 3D, video, and vector graphics. Open a guide, select **Gemini CLI** or **Antigravity**, and copy the setup command or example prompt.

The directory links to external repositories. Check each project's prerequisites, license, and installation instructions before running a command. The five workflows in [`skills/`](skills/) are included locally.

## How it works

The interface uses HTML, CSS, JavaScript and inline SVG. The downloaded project works offline, including the kitten, music and model profiles. Following source links or installing third-party skills requires a connection.

| If you want to… | Start here |
| --- | --- |
| Change the kitten, orbits or theme colors | [`index.html`](index.html) · SVG artwork, animation rules and `scenes` |
| Update a model comparison | [`index.html`](index.html) · `library` entries and their Google sources |
| Edit a downloadable workflow | [`skills/`](skills/) and its matching profile in `library` |
| Curate the review wall or skill directory | [`index.html`](index.html) · `posts`, `catalog` and `notes` |
| Check what gets published | [`build.cjs`](build.cjs) and [`vercel.json`](vercel.json) |

**Local state.** The theme and prediction live in browser storage. Clearing site data resets both. Each view has its own bookmarkable address.

**Deployment.** Run `node build.cjs` to prepare the static site in `dist/`. The build copies the page and playlist. The screenshot gallery and contributor documentation stay in the repository.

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
