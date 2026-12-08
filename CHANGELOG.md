# Changelog

All notable changes to ICOR Focus. Versions follow [Semantic Versioning](https://semver.org/).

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
