---
name: tool-add
description: Add a tool to the NAPCORE tools catalogue, as a hand-crafted page or a publiccode.yml registry entry. Checks that it is not listed already, takes every field from a source (repository, website, specification), reports a draft with numbered questions, writes the page only after the answers, then verifies. Use when asked to add, list or include a tool, given its repository URL, website or name.
argument-hint: <repository URL, website or name of the tool>
---

# Add a Tool

Add `$ARGUMENTS` to the catalogue.

The field reference is in the contributor guides: [TOOLS.md](../../../TOOLS.md) for a
hand-crafted page, [PUBLICCODE.md](../../../PUBLICCODE.md) for a tool whose repository has a
`publiccode.yml`. Read the one that applies. Follow
[conventions.md](../shared/conventions.md) for the working agreement, the writing rules
and commits.

## Procedure

1. Check that the tool is not in the catalogue already: search `docs/tools/` and
   `docs/data/publiccode-registry.yaml` for its name and repository URL. Check whether it
   is really a standard (then it belongs in `docs/data/standards.yaml`) or a specification
   documented as a tool, as with DATEX II Documentation and the mobilityDCAT-AP
   Specification. Check whether it was suggested in a GitHub discussion
   (`tool-suggestions` category); if so, the commit names the discussion. `gh` has no
   discussion command; match on the repository URL or website in the body, since
   suggestions for similar tools have similar titles:

   ```bash
   gh api graphql -f query='{repository(owner:"napcore-tools",name:"web-awesome_napcore_tools"){discussions(first:100){nodes{number title category{name} body}}}}' \
     --jq '.data.repository.discussions.nodes[]|select(.body|test("<owner>/<repo>";"i"))|"\(.number) [\(.category.name)] \(.title)"'
   ```

   Also compare the intended title with the existing titles (`grep -h "^title:" docs/tools/*.md`
   and the registry): a title one word away from another tool's needs a distinguishing word.
2. Pick the route. A `publiccode.yml` in the repository means a registry entry; otherwise
   write a hand-crafted page.
3. Collect every frontmatter value from a source:
   - repository facts with `gh api repos/<owner>/<repo>`: licence (SPDX id), homepage,
     description, default branch, releases and tags
   - `license`: when GitHub reports none, look in `CITATION.cff`, the package metadata
     (`pyproject.toml`, `package.json`) and the README. Name the file it came from, and make
     it a question when no LICENSE file backs it.
   - `lastUpdated`: the latest release, or the last commit on the default branch
     (`gh api "repos/<owner>/<repo>/commits?per_page=1"`). `pushed_at` also counts pushes
     to other branches; check those for newer unmerged work
     (`gh api repos/<owner>/<repo>/compare/<default>...<branch> --jq .ahead_by`) and mention
     it with the `status` question.
   - `firstRelease`: the first release. For a specification, take the dates from its own
     revision table; a GitHub release can be published months after the document. With no
     releases or tags, leave it unset: the repository's creation date is not a release.
   - `developer` and contributors: `CITATION.cff` (authors and affiliations) and
     `gh api repos/<owner>/<repo>/contributors`
   - the README and website for what the tool does, what it is built with and how it is run.
     Check each command against the repository tree before using it (READMEs keep renamed
     paths), and whether a container image is published or has to be built.
   - supported standard versions from the files themselves (a shape file's
     `owl:versionInfo`, schema files), not from README badges or prose
   - `status` (upkeep) and `maturity` (readiness) separately, see
     `docs/.vitepress/core/utils/toolStatus.ts`. Leave `maturity` unset unless the project
     states it; a 0.x version number is not a statement.
   - `endorsed: true` only for a NAPCORE product, e.g. one from a NAPCORE task or the
     mobilityDCAT-AP organisation
4. Find precedents: tools in the same category, for the title pattern, the `type` value and
   the categories and standards they use (`grep -h "^type:" docs/tools/*.md | sort | uniq -c`).
   Choose categories by their descriptions in `docs/data/categories.yaml`, not by slug.
5. Find pages that should link to the new tool, and pages that already describe it or the
   thing it implements. Those descriptions become links to the new page in step 7. Also
   find what points to the tool upstream (`gh search code "<owner>/<repo>" --owner <owner>`):
   a specification that names it as its validator supports `endorsed` and `status`, and is a
   better source than the README.
6. Report: the draft frontmatter with each value checked, the slug, a body outline, and
   numbered questions with recommendations (typically slug, categories, standards,
   `endorsed`, `maturity`, contributors to name, the licence when no LICENSE file states
   it, and the title when it is close to an existing one). Stop and wait for the answers.
7. Write the page after the answers:
   - a short body: what the tool does, how to use or run it, how to take part; one short
     section each
   - no lists that repeat the Quick Info or the metadata box (standards, licence, links)
   - related tools by linking to the standard or category page that lists them
   - end with `<ToolMetadata />`

   Then replace the duplicates found in step 5 with links.

8. Verify as in [verification.md](../shared/verification.md). Also check that the tool
   shows on its category pages and on the page of each of its standards, and that the Quick
   Info shows the rows you expect (a `null` field shows no row).

Commit message: `tools: Add <Title>`, with a body that says what the tool is, why it belongs
in the catalogue, and any choice that is not obvious (title, categories, what was left out).
