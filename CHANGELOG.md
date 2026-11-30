# Changelog

## Unreleased

- Add weekly and monthly activity calendars with group programs and same-day self check-in in the web demo.
- Add a dark theme that starts from the system setting, with a footer button to switch between light and dark.
- Give the web app a paper-inspired theme with brighter quiz states and Vietnamese-friendly typography.
- Use a consistent scale effect when hovering over web controls.
- Place the answer and skip actions on the same row.
- Use a fixed-label privacy switch on the quiz result page, apart from review and ranking links.
- Add a top-three podium and restyle the leaderboard standings.
- Replace the mobile bottom navigation with a sticky header and hamburger menu.
- Add an account sidebar with results, editable profile, and sign-out, plus the account name in the header.
- Anchor the footer to the bottom of short pages.
- Keep sign-in to email and password and remove the leaderboard link from guest account forms.

- Add the `@gdhd-trunghai/ui` workspace package for shared UI components and styles.

## 0.1.0

### Breaking

- `node scripts/init.mjs` now runs `pnpm install` and `pnpm setup:git` and needs `--yes` without a terminal;
  run `node scripts/init.mjs <repo-name> --scope <scope> --yes` (add `--skip-install` to rewrite only).
  The scope now defaults to the `origin` remote owner instead of `@nodeint`, so pass `--scope` without a remote.
  ([#2](https://github.com/nodeint/template/pull/2))
- Migent configuration moves to schema 8: set `schema_version: 8` in `.migent/config.local.yaml`, rename a
  `product` role override to `product_analyst`, and add `product_reviewer`, `architect_reviewer`, and
  `planner_reviewer` overrides where you set review models. ([#2](https://github.com/nodeint/template/pull/2))

### Added

- `node scripts/init.mjs` sets up a template repository in one command: it prompts for the name and scope,
  previews the files it rewrites, asks for confirmation, and runs `pnpm install` and `pnpm setup:git`.
  In a terminal, blank answers use the `origin` remote defaults, then `my-project` and `@<name>`,
  and confirmation defaults to yes. ([#2](https://github.com/nodeint/template/pull/2))
- Template files now use `<package>`, `@scope`, `<owner>`, and `<repo>` placeholders, which init replaces.
  ([#2](https://github.com/nodeint/template/pull/2))

### Changed

- Remove the empty starter modules (`constants.ts`, `types.ts`, `utils/`) from `packages/example`;
  its package layout now lists only `src/index.ts`. ([#2](https://github.com/nodeint/template/pull/2))
