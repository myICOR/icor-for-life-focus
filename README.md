# ICOR Focus

**Beta.** ICOR for Life 3.0 is in beta: it shows how the ICOR methodology works in Obsidian, and it will change as we learn. An update can bring breaking changes; before a breaking update touches your notes, ICOR for Life tells you what changes, makes a backup and waits for your OK.

**Works best with the ICOR for Life folder.** ICOR Focus is part of the ICOR for Life suite, and it is built for the free ICOR for Life folder: the scaffold with the folders, the schema, the templates and the AI instructions the plugins share. Get it at [myicor.com/obsidian](https://myicor.com/obsidian). In a vault without that folder, some features won't find what they expect, and things may not work as this README describes.

**Is everything under control? What mattered most this week?**

Focus is the front page of the ICOR for Life suite. Three views share one
calm shell: a plain title, **Today · Map · List** on the right (keys 1, 2, 3),
one status line, the work in groups in order of urgency, and on the right the
selected item with its properties and what you can do, each with its key.

Part of the [ICOR for Life](https://myicor.com/obsidian) suite.

## Getting started

Click the Focus icon in the ribbon on the left, or run one of these from the
command palette:

- **Open Focus: Today**, **Open Focus: Map**, **Open Focus: List**
- **Open Focus** (the view you used last)
- **Save the Focus filters as a view**, **Open a saved Focus view**

There is nothing to set up. Focus draws itself from your notes and their
`type` property, and uses the other ICOR plugins when they are on.

## Today

"Friday 4 December · 0 of 6 h planned · 28 things need you", then one list in
groups, most urgent first; a group with nothing in it is not shown.

- **Your day**: today's Highlight (the Weekly Goal planned on today, from ICOR
  Planner 1.10 or newer), or a quiet "Choose today's Highlight"; the other
  Weekly Goals planned on today; the next event; the day's next tasks. More than
  five Weekly Goals shows one quiet "2 over five".
- **Overdue**: each overdue task outside a project, with the day it was due.
- **Inbox**: one row, "73 things to process", with how old the oldest is.
- **Projects that need you**: a started project with overdue tasks, no next
  task, no goal, or no work in 14 days; the first five, then "21 more". Draft,
  paused, finished and dropped projects never need you.
- **Select, then act.** Rows stay quiet and take the whole width. Click a row
  (or press Space): it shows in the right sidebar's **Context** tab, which
  opens if it is folded (one setting, "Open the sidebar when I select
  something", turns that off; arrow keys never open it). Context says why it is
  here ("Needs you: nothing planned next."), its properties (an empty one reads
  as a verb, "Set goal" G), its last line, and its actions with their keys:
  **Add a next task** T (type it, Enter: ICOR Planner adds it to the project),
  **Ask Holista what's next** A (with ICOR Agents; Focus never sends it for
  you), **Open the project note** ↵, **Pause the project** P (its status
  becomes "paused", with Undo). The keys work in Focus too; ⌘⇧J goes to
  Context and back. On a phone a tap opens the item itself.
- **Done is a state.** When nothing needs you, one line says so and your day
  still shows.
- **A plugin that is off hides what it gives.** Without the Planner there is no
  Your day and no "no next task"; without ICOR Agents no Ask action. A core
  plugin that is off is named at the top with **Turn it on**; nothing is turned
  on until you click.

## The map

The life board: where your attention went, by area of your life.

- **One line says it**: "Your week · Company accounted for 48% of recorded activity. ● Health got
  none." The small dot is the view's one orange mark.
- **The share bar** splits the attention by Key Element in tones of grey, with
  a legend ("Company 48% · Family 22% · … · Health 0"); an item in two areas
  gives half to each. A project counts its own work; its tasks count once.
- **Who did the work**: "● You 31 · ✦ With AI 9 · ⧈ AI only 4", each a button
  that filters.
- **One group per area**, busiest first, its items as cells with their type's
  badge, the day and who did it, most attention first (the top fifth lit, the
  lowest quieter); "Not connected" for items in no area; then **No attention in
  7 days**, the areas that got nothing, as rows you can select.
- **Filters**: All, Me, With AI, AI only; the range (Today, 7, 14 or 30 days, a
  quarter); and **Kind** (each kind, My Life + contacts, started projects only).

## The list

A table of everything that had your attention: saved views as tabs (All, "This
week, my projects", "Work with AI", + to save the filters; Shift and 1 to 9
open one, right-click deletes), the filters, then groups by Key Element (or
kind, goal, project, none) with their count and share. Each row: its type's
badge, its name, who did the work, seven small bars for how much attention it
had each day of the last week, and when it was last touched.

- **Keyboard everywhere**: the arrow keys walk rows and cells (↑↓ to the row
  above or below, ←→ in reading order), Home and End, Enter does the first
  action, ⌘Enter opens in a new tab, a letter does the action that shows it, ?
  explains the view and its keys.

## Who did the work

Every note gets one of three marks:

- **Me**: you worked on it (opened it, wrote about it in a daily note, or it
  changed on a day no AI touched it).
- **AI only**: an AI changed it. The AI log (a `type: log` note a day in your
  AI's folder) names what it changed, and in every ICOR Agents conversation an
  answer that changed notes names them on a "Changed: [[…]]" line. A
  "Read: [[…]]" line (notes the AI only read) does not count; the single
  "Worked on: [[…]]" line of older conversations still does.
- **With AI**: the AI changed it in a conversation you started, or you and the
  AI both worked on it the same day.

An AI never writes in your daily notes, so they always stay yours.

## What it counts

- **Edits** of a note (its file time). Twenty or more notes written inside one
  minute (an install, an unzip, a script) are a bulk write, not you: they are
  dated by their `created` property instead. **Count file edits** in settings
  turns this signal off.
- **Mentions in daily notes**, dated by the day of the note.
- **Backlinks**, dated by the day their source changed.
- **Opens**, logged on this device only and kept for a quarter.
- **The AI's work**, from its log and the conversations.
- **Tasks**, carried over to their project.

## What it leaves out

- **The AI's and the system's own files** (your AI's folder and the _System
  folder, as your schema names them, and AGENTS and LICENSE at the top). **Show the AI's and the system's files** in
  settings brings them back. What the AI changed in your own notes always
  shows, marked.
- **README pages** and **10 Files** (files, not notes). Settings change both.

## Machine layer

Focus writes what it computed to `.icor-for-life/icor-for-life-focus/`:

- `attention.json` (schema 2): every note in the range, ranked, with `who`
  (`me`, `together`, `ai`), `lastTouched`, its Key Elements, goals and
  projects, and the score split by signal; the projects with what their tasks
  carried over; how many notes carry each mark; and the saved views. Your AI
  reads it to answer "what did we work on together this week?".

The folder is hidden and nothing in it is a note. Deleting `attention.json`
loses nothing: the next recompute writes it again.

**Your saved views** are in Focus's own settings (its `data.json`), so
Obsidian Sync carries them to your other devices when "Community plugin
settings" is on in Sync. Up to 2.0.0 they were in `views.json` in the hidden
folder, which Sync leaves out; Focus moves them into its settings the first
time 2.1.0 starts and never writes that file again.

**One way to read the vault.** Focus reads your schema, its folders and
colours, and your daily notes folder through the ICOR kit, the same small
piece every ICOR for Life plugin carries a copy of (at the top of `main.js`,
between `ICOR kit: BEGIN` and `ICOR kit: END`). It needs no other plugin.

Other plugins reach Focus as `app.plugins.plugins["icor-for-life-focus"].api`:
`open(view, savedView)`, `attention()` and `views()`.

## What it touches

- **Reads your notes, their properties and links.** It uses the Planner's,
  the Journal's, ICOR Agents', Canvases' and ICOR Connect's published APIs when
  they are on, and nothing else of theirs.
- **Writes** a small local log of which notes you opened (this device only),
  `attention.json`, and its settings (your saved views and filters). It
  never changes a note.

**It makes no network connection and starts no process.**

## Good to know

- **It only renders what the signals say.** An empty-looking map means a quiet
  period, not a broken plugin.
- **Beta.** In daily use in a real vault, and you will find rough edges. If
  something looks off, open an issue.

## Support

What myICOR supports: the plugin as published in a tagged release, on the
current version, installed from that release. Bugs go to this repo's issues,
security reports to the process in `SECURITY.md`.

What the community maintains: anything marked community-maintained, including
community source adapters. We review it before it is merged. We do not support
it, we cannot promise it keeps working, and it can be disabled or removed in
any release.

What is yours: your own changes, your fork, your local patch. Please reproduce
the problem on a clean install of the current release before reporting it.

## Part of the ICOR for Life suite

ICOR Focus is one of the plugins of [ICOR for Life](https://myicor.com/obsidian): your life and work in Obsidian as plain markdown, organised by ICOR (Input, Control, Output, Refine). Each plugin works on its own. Together they work best, because they share one structure for your notes, one look and one place for your AI.

- [ICOR Objects](https://github.com/myICOR/icor-for-life-objects): your notes as connected objects, each of the right type in its folder.
- [ICOR Journal](https://github.com/myICOR/icor-for-life-journal): your journal entries as a calm journal you can browse.
- [ICOR Planner](https://community.obsidian.md/plugins/icor-for-life-planner): your week on one board, with tasks, starred email and calendars.
- [ICOR Agents](https://community.obsidian.md/plugins/icor-for-life-chat): a chat panel and bots that work from your vault.
- [ICOR Connect](https://community.obsidian.md/plugins/icor-for-life-connect): your myICOR membership inside your vault.
- [ICOR Canvases](https://community.obsidian.md/plugins/icor-for-life-canvases): ink, nested canvases, and where every note sits on them.
- **ICOR Focus** (this plugin): the suite's front page: what needs you today, and where your attention went.
- [ICOR Outliner](https://community.obsidian.md/plugins/icor-for-life-outliner): lists that behave like an outline.
- [ICOR PDF Annotation](https://community.obsidian.md/plugins/icor-for-life-pdf-annotation): highlights on a PDF as notes in your vault.
- [ICOR Scratchpad](https://community.obsidian.md/plugins/icor-for-life-scratchpad): a floating scratchpad behind a shortcut you pick.
- [ICOR SQLite Viewer](https://github.com/myICOR/icor-for-life-sqlite-viewer): the SQLite databases in your vault, read-only, with dashboards.
- [ICOR Terminal](https://community.obsidian.md/plugins/icor-for-life-terminal): a real terminal inside your vault.
- [ICOR Interface](https://community.obsidian.md/plugins/icor-for-life-interface): the vault's look in one place, drawn by the INKLINE theme.

They are made for the ICOR for Life vault, which sets up the folders, the note types and the AI they share. Get it, and learn the ICOR way, at [myicor.com/obsidian](https://myicor.com/obsidian).

## Licence

Source available, not open source: this plugin is under the [PolyForm Shield License 1.0.0](LICENSE), held by Paperless Movement, S.L. (myICOR).

In plain words:

- **Use it for anything**: privately, at work, in your business, free of charge.
- **Change it** for your own use, and share your changes with the people you help.
- **Don't build a competing product or service on it**: no plugin, app, suite, course or coaching service, free or paid, that does what ICOR for Life or myICOR does. Coaching and setting up ICOR for Life for others is part of the myICOR membership.

Versions released before 0.9.1 stay under the MIT License, as they were published. Releases before 0.7.0 keep the ICOR for Life Source-Available License (Code) v1.0 they were published with.

The licence covers the code only. "ICOR", "ICOR for Life", "myICOR" and
"Paperless Movement" are trademarks of Paperless Movement, S.L.; a fork needs
its own plugin id and name. See `TRADEMARK.md`.

Contributions are welcome as pull requests under the same terms as the
project, the PolyForm Shield License 1.0.0, with a DCO sign-off on every
commit. See `CONTRIBUTING.md`.

Bundled third-party components keep their own licences; see
`THIRD-PARTY-NOTICES.md`.
