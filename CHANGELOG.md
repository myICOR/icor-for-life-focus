# Changelog

All notable changes to ICOR Focus. Versions follow [Semantic Versioning](https://semver.org/).

## [3.1.0] - 2026-12-14

- Create linked tasks, notes and sources from Inbox. See waiting files and unread sources separately, and look back another 30 days when needed. Fresh setups count open checkboxes and explicit review flags as follow-ups. Existing review choices are preserved.

## [3.0.3] - 2026-12-09

- **Delete from the Inbox.** Every file waiting in the Inbox (a note, a canvas, a PDF, a handwritten page) has Delete, key D: it goes to the vault's own trash folder at once, and Undo in the notice puts it back. For what was made by accident.

## [3.0.2] - 2026-12-09

- Fixed: on Home and in Context ("Selected in Focus") a task's Status, Due and Project could not be changed. Each one now opens ICOR Planner's own picker: Status (Open or Done, with Undo), Due (Today, Tomorrow, Friday, Next week, Another day…, No due date), Planned or When (the day it is planned on) and Project (find a project or habit, or make a new one from what you type). Click the row or press Enter on it in Context; D (due date) and L (project) work on Home's selected row too; a right-click on a Home row shows the same pickers.
- A project's Status in Context opens a picker too: Draft, Started, Paused, Finished, Dropped, each by its shape, with Undo. P still pauses it.
- A task's "Plan it on the board" is "Open the board" now (P), so it never reads like the Planned picker beside it; Project offers "No project" for a linked task.
- An overdue task says which day is late: Planned and Due are two rows, never a planned day shown as Due.
- Needs ICOR Planner 2.0.3 for the task pickers; with ICOR Planner off or older, the rows say their value and offer nothing (no more "Set project" that does nothing).

## [3.0.1] - 2026-12-08

- ICOR kit 1.15.0: clean for the directory's source and CSS scan (Obsidian's createEl, no unnecessary type assertions, no text-decoration-color, clip-path, column-gap or :has in the settings look); nothing behaves differently
- A committed package-lock.json, and the build makes main.js from the repository's own files (the ICOR kit lives in src/icor-kit.js), so the directory's build check passes
- Its own styles use no all, no important flag, no :has, no clip-path and no multi-value text-decoration; nothing looks different

## [3.0.0] - 2026-12-08

- **The ICOR for Life 3.0 launch version.** Focus is rebuilt for the ICOR kit and the INKLINERL design, and works with inline objects in every note and the Context sidebar across the suite. Nothing in your notes, settings or data changes.

## [1.0.1] - 2026-11-30

### Changed
- The README has a section on the ICOR for Life suite: what each plugin does, where to get it, and that they work best together.
- An older Obsidian is only offered versions that can still be downloaded.

## [1.0.0] - 2026-11-30

The first public release under the PolyForm Shield License 1.0.0 (see `LICENSE`).

ICOR Focus shows where your attention actually goes: you sit in the center of the map, today's work orbits close, older work ripples outward, and every entity type keeps its own color and shape. Part of the ICOR for Life suite.

Versions before 1.0.0 were published under earlier licences and stay under them: the MIT License from 0.7.0, and the ICOR for Life Source-Available License (Code) v1.0 before that. Their history is not part of this repository.
