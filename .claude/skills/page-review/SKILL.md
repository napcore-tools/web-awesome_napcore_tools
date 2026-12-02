---
name: page-review
description: Review and shorten an existing page of the NAPCORE tools site (a page under docs/, a tool page, or a data-driven page such as a standard). Checks every claim against the code, the live project and external sources, reports findings with numbered questions, rewrites only after the answers, then verifies. Use when asked to review, shorten, check or tidy up a site page. To add a new tool, use tool-add instead.
argument-hint: <page path, e.g. docs/about.md>
---

# Page Review

Review the page `$ARGUMENTS`.

The goal is fewer words. Every fact lives in one place and other pages link to it, and
nothing on the page is contradicted by the repository or the live project.

Follow [conventions.md](../shared/conventions.md) for the working agreement, the writing rules and
commits.

## Procedure

1. Read the whole page with line numbers and note its size (`wc -l -w`). For a generated
   page, read its source too: the template, the component and the YAML entry it is built
   from. A registry tool has no Markdown page; read its entry in
   `docs/data/publiccode-registry.yaml` and its cached `docs/data/publiccode/<slug>/publiccode.yml`.
2. Check every claim against a source before judging the prose:
   - the code and data, e.g. valid statuses in `core/validation/tools.ts`, the number of
     categories and standards, the edit-link text in `config.ts`
   - the live project: GitHub Discussions categories and activity (`gh api graphql`),
     existing issues, whether named files exist on GitHub `main`
   - external facts: fetch the source (the project's repository, napcore.eu, the
     specification) and compare names, numbers, versions and dates
3. Find what depends on the page: links and anchors from other pages, the README and tests
   (`grep` for the path and for `#anchor`). Keep anchors that are linked from elsewhere.
4. Find duplicates of the page's content on other pages and in the README.
5. Report the findings in a short list (wrong names, promises not kept in practice,
   contradictions, duplicates, stale lists, American spellings), propose the new shape as
   a numbered outline, and ask the questions. Stop and wait for the answers.
6. Rewrite after the answers. Then replace each duplicate elsewhere with a link.
7. Verify (see [verification.md](../shared/verification.md)), report what changed and which claims
   were removed, and stop.
