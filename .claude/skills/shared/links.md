# Links to Files That Are Not Pages

The base rule is in `.claude/CLAUDE.md` (OKF Bundle): link to a `.md` file of the bundle with
`<a :href="withBase('/okf/index.md')" target="_self">`, and to `/feed.rss` with
`target="_blank"`. Import `withBase` in a `<script setup>` block at the top of the page.

Further points:

- VitePress rewrites a Markdown link to a `.md` file into `.html`.
- The client router takes the click on any same-site link whose extension it does not know
  (`.md`, `.rss`) and goes to `<path>.html`. A `target` attribute stops that: `_self` for
  the same tab, `_blank` for a new tab.
- Known extensions (`.zip`, `.txt`) work as ordinary Markdown links.
- `feed.rss`, `llms.txt` and `llms-full.txt` exist only in a build. Under `npm run dev`
  their links show the "not found" page. The OKF bundle is served in dev by a plugin.
- Check the `href` and also click the link in an e2e test. An attribute check alone missed
  the router problem.
