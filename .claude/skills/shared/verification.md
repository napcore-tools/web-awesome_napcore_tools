# Verification

- `npx prettier --check <files>`
- `npm run build`: fails on dead internal links and bad anchors.
- Inspect the built page (`docs/.vitepress/dist/<page>.html`) for the links that matter,
  and the page's `.md` copy in `dist` for the llms.txt export.
- Affected tests: `npx vitest --run --maxWorkers=4 <path>` and
  `npx playwright test <spec>` (starts its own dev server on a free port).
- After each push in the release flow below, wait for that repository's "Deploy VitePress
  site to Pages" run (`gh run watch <id> -R <owner>/<repo>`) and fetch the changed URLs.

## Environment

- If `npm` or `npx` is not found, Node is not on the shell's PATH. In PowerShell run
  `fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression; fnm use v25`,
  and run `git commit` there too, as the pre-commit hook calls npm.
- Most repository files have CRLF endings. `sed -i` in Git Bash rewrites them to LF; run
  `unix2dos -q <file>` afterwards, or use the Edit tool.
- The pre-commit hook runs lint-staged and the whole e2e suite, about half a minute.

## Release Flow

Push only when asked, one step at a time:

1. Staging: `git push`. Local `main` tracks `origin/main`, the fork
   `rhorenov/web-awesome_napcore_tools`, which deploys to
   https://rhorenov.github.io/web-awesome_napcore_tools/. Validate there.
2. Production, after the user confirms staging: `git push upstream main`
   (`napcore-tools/web-awesome_napcore_tools`), which deploys https://awesome.napcore.eu.
3. Optional private preview: `git push gitlab main:master`.

`gh` defaults to `napcore-tools/web-awesome_napcore_tools` (`gh repo set-default`), so
issues and pull requests go to production whatever the remote names.
