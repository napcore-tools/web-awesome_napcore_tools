# Conventions

Shared by the `page-review` and `tool-add` skills.

## Working Agreement

- Ask questions as plain text in the reply, numbered, each with a recommendation. The user
  answers by number ("3. yes", "4. open").
- A question answered "open" is not decided. Keep the previous wording on the page for that
  point and record the question.
- Show the text of anything public (GitHub issues, discussion edits) before creating it.
- Open questions end up as GitHub issues on `napcore-tools/web-awesome_napcore_tools`
  (maintainer tasks) or in an existing GitHub discussion (policy for the community), not in
  a file in the repository.

## Writing Rules

- One short paragraph or one short list per section. Fold a section into its neighbour when
  it has one fact.
- Replace a hand-kept list of things the site already lists (categories, standards, the
  tools of a standard) with a link to that page. Such lists go stale.
- Cut what restates something else: rejection reasons that mirror the criteria, a closing
  tip that repeats the first step, contact details given twice.
- Cut promises that practice does not keep (review within N days) and claims that cannot be
  verified. Say which claims were removed, never drop them silently. If the user wants a
  claim kept, make it true first and then state it precisely.
- Do not state what goes stale (a current version number); link to where it is kept.
- Link straight to the target: the new-discussion URL with `?category=tool-suggestions`,
  not the Discussions front page.
- No emoji, no bold lead-ins on list items, Title Case headings, as on the rest of the site.
- Do not change policy while editing. If an edit removes a policy line, list it among the
  open questions.

Links to files that are not pages (`.md`, `.rss`, `.txt`, `.zip`) have pitfalls; see
[links.md](links.md) before adding one.

## Commits, When Asked

- One commit per page, message `<area>: <Subject>` (`contribute: Shorten the page`,
  `tools: Add Transitous`), with a body that says what was cut or added and why.
- Follow-up fixes to a page are folded into that page's commit (amend, or fixup and
  autosquash) while it is unpushed.
- Code changes found along the way go in their own commits.
- Commit only the files of the page and its duplicates; leave unrelated working-tree
  changes alone.
