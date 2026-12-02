# Awesome NAPCORE Tools - Project Context

## Project Overview

This is a VitePress documentation site for the Awesome NAPCORE Tools - a catalog of tools, standards, and resources for European mobility data exchange and Intelligent Transport Systems (ITS).

## Language

All user-facing content must use **British English** spelling. Key differences:
- catalogue (not catalog), cataloguing (not cataloging)
- organisation/organisations (not organization/organizations)
- recognised (not recognized)
- standardised (not standardized)
- prioritise (not prioritize)
- harmonise (not harmonize)
- centralised (not centralized)
- synchronisation (not synchronization)

## Technology Stack

- **Framework**: VitePress (Vue 3-based static site generator)
- **Language**: TypeScript with strict typing
- **Styling**: CSS with VitePress theming
- **Linting**: ESLint with flat config format (`eslint.config.js`)

## Code Conventions

### TypeScript Patterns

- **Always use existing interfaces**: The `Tool` interface in `docs/.vitepress/core/data-loaders/tools.data.ts` is the canonical type for tool metadata
- **Use `Partial<Tool>`** for validation and partial data contexts (not `Record<string, unknown>` or `any`)
- **Prototype safety**: Use `Object.hasOwn(obj, key)` instead of `obj.hasOwnProperty(key)`
- **Unused parameters**: Prefix with underscore (e.g., `_router`, `_filename`) to satisfy ESLint

### ESLint Configuration

- Uses flat config format in `eslint.config.js`
- Configured to ignore underscore-prefixed unused variables:
  ```javascript
  '@typescript-eslint/no-unused-vars': ['warn', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_'
  }]
  ```
- Avoids `any` types - use proper TypeScript types or `unknown` with type guards

## Architecture Patterns

### Tool Documentation

Tool pages live in `docs/tools/*.md` with YAML frontmatter containing metadata:
- `title`, `description`, `categories`, `status`, `license`
- Optional: `maturity`, `repository`, `website`, `documentation`, `demo`, `developer`, `maintainedBy`, `mainContributor`, `technology`
- `status` (active | maintenance | deprecated) is upkeep; `maturity` (concept | development | beta | stable) is
  readiness. Both vocabularies live in `docs/.vitepress/core/utils/toolStatus.ts`
- Arrays: `standards`, `tags`

### Components

**QuickInfo Component** (registered as `QuickInfo`; file
`docs/.vitepress/theme/components/tools/ToolQuickInfo.vue`):
- Auto-generates the Quick Info metadata table (links, license, maintainer, status, …)
- Resolves the page's `Tool` object from `tools.data` (single source of truth)
- Conditional rendering with `v-if` for optional fields
- **Auto-injected**: a page with `document: tool` in its frontmatter gets the `# title`,
  a description blockquote, and a `## Quick Info` + `<QuickInfo />` block prepended by
  `napCoreMarkdownPlugin` — you do **not** write `<QuickInfo />` by hand

**ToolMetadata Component** (`docs/.vitepress/theme/components/tools/ToolMetadata.vue`):
- Renders the metadata box at the **end** of a tool page (categories, standards, license,
  maintenance, type, language, technology, tags) directly from frontmatter
- Add it manually as the last line of the page: `<ToolMetadata />`

**Global Component Registration**:
All custom components are registered in `docs/.vitepress/theme/index.ts`:
```typescript
enhanceApp({ app, _router, _siteData }) {
  app.component('ComponentName', ComponentName)
}
```

### Data Loaders

VitePress data loaders (files ending in `.data.ts`, in `docs/.vitepress/core/data-loaders/`):
- `tools.data.ts`: Parses tool markdown frontmatter, exports `Tool` interface
- `stats.data.ts`: Combines manual and dynamic statistics
- `blog.data.ts`: Loads blog posts using `createContentLoader()`, exports `BlogPost` interface
- `categories.data.ts`, `standards.data.ts`, `blogTags.data.ts`: Load the YAML files in `docs/data/`

`docs/.vitepress/core/config/sidebar.ts` builds the dynamic sidebar with tool counts per category.

**Tool Validation** (`docs/.vitepress/core/validation/tools.ts`):
- Validates tool frontmatter using `Partial<Tool>` type
- Caches validation results globally
- Checks required fields, categories, and status values

### Blog Architecture

**Blog Implementation** (Added 2025):
- Located in `docs/blog/` with posts in `docs/blog/posts/*.md`
- Uses VitePress `createContentLoader()` API for efficient data loading
- Custom components in `docs/.vitepress/theme/components/blog/`
- Separate CSS file: `docs/.vitepress/theme/blog.css`

**Blog Components**:
- `BlogCard.vue`: Displays individual post cards (title, date, author, description, tags)
- `BlogGrid.vue`: Grid layout with tag filtering support
- `BlogPostMeta.vue`: Metadata display for individual posts (date, author, tags)
- `BlogTagFilter.vue`: Interactive tag cloud for filtering posts
- `BlogPreviewBanner.vue`: Shows banner when preview mode is active

**Blog Post Interface** (`blog.data.ts`):
```typescript
interface BlogPost {
  title: string
  url: string
  date: { time: number; string: string }
  author?: string
  tags?: string[]
  description: string
  excerpt?: string
  published?: boolean
  publishDate?: string  // For scheduled posts
}
```

**Blog Post Frontmatter**:
```yaml
---
title: Post Title
description: Short description
date: 2025-11-06          # Display date for sorting
publishDate: 2025-11-06   # Optional: hide until this date
author: Author Name
tags:
  - tag1
  - tag2
published: true           # Set to false for drafts
---
```

**Preview Mode** (Environment Variable):
- Set `VITE_PREVIEW_MODE` (any value) to show scheduled posts
- Checks: `typeof process.env.VITE_PREVIEW_MODE !== 'undefined'`
- Implemented in `core/utils/postVisibility.ts`, used by `blog.data.ts` and `buildEnd.ts`
- Shows visual banner when active (BlogPreviewBanner component)

**RSS Feed Generation** (`buildEnd.ts`):
- Generated at build time using `buildEnd` hook
- Uses `feed` npm package
- Respects `published` and `publishDate` fields
- Respects preview mode environment variable
- Output: `feed.rss` in build directory

### Blog Tag Resolution System

**Architecture Overview:**
The blog uses a smart tag resolution system that maps tag slugs to proper display titles and URLs based on their type. Tags automatically link to category pages, standard pages, or blog filtering.

**Tag Types:**
1. **Category tags** (`type: 'category'`) - Link to `/categories/{slug}` (e.g., "validators" → "Validators")
2. **Standard tags** (`type: 'standard'`) - Link to `/standards/{slug}` (e.g., "datex-ii" → "DATEX II")
3. **Blog-specific tags** (`type: 'blog-tag'`) - Link to `/blog?tag={slug}` (e.g., "technical" → "Technical")

**Resolution Order** (`docs/.vitepress/core/utils/tagResolver.ts`):
1. Check if slug matches a category in `categories.yaml` (via `metadata/categories.ts`) → return category title and `/categories/{slug}` URL
2. Check if slug matches a standard in `standards.data.ts` → return standard title and `/standards/{slug}` URL
3. Check if slug exists in `data/blogTags.yaml` → return custom title and `/blog?tag={slug}` URL
4. Fallback: use slug as-is for title and `/blog?tag={slug}` URL

**Key Files:**
- `docs/.vitepress/core/utils/tagResolver.ts` - Core resolution logic, exports `resolveTag()` and `resolveTags()`
- `docs/.vitepress/core/metadata/blogTags.ts` - Client-safe wrapper for blog tag metadata
- `docs/.vitepress/core/data-loaders/blogTags.data.ts` - VitePress data loader for `blogTags.yaml`
- `docs/data/blogTags.yaml` - YAML source for custom blog tag titles

**Adding Custom Blog Tags:**
Edit `docs/data/blogTags.yaml`:
```yaml
technical:
  title: Technical
traffic-management:
  title: Traffic Management
```

**Tag Resolution Interface:**
```typescript
interface ResolvedTag {
  slug: string;        // Original slug from frontmatter
  title: string;       // Display title (resolved)
  type: TagType;       // 'category' | 'standard' | 'blog-tag'
  url: string;         // Link URL
}
```

**CSS Styling Organization:**
- **All tag styles are component-specific** - each component owns 100% of its CSS classes in its `<style>` section
  - `BlogCard.vue` owns ALL `.blog-tag` styles (including `.blog-tag.category`, `.blog-tag.standard`, etc.)
  - `BlogPostMeta.vue` owns ALL `.tag` styles (including `.tag.category`, `.tag.standard`, etc.)
  - `BlogTagFilter.vue` owns ALL `.tag-button` styles (including `.tag-button.category`, `.tag-button.standard`, etc.)
- **blog.css contains NO tag-specific styles** - only blog-wide layout and container styles
- **Design principle:** Each component is fully self-contained and portable

**Visual Design:**
- **Blog-only tags**: Gray background, gray text → light blue on hover
- **Category/Standard tags**: Light blue background, blue text → solid blue with white text on hover
- **Design principle**: Tags linking to dedicated pages get a subtle brand-colored accent to distinguish them from filter-only tags

**URL Parameter Filtering:**
- Tags link to `/blog?tag={slug}` for blog-specific filtering
- BlogTagFilter reads `?tag=` parameter on mount and selects matching tag
- "Clear All" button removes query parameter using `window.history.replaceState()`

### OKF Bundle

The catalogue is also exported in Google's Open Knowledge Format (OKF) v0.2
([spec](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md)):
one Markdown "concept" file per tool, standard and category, with YAML frontmatter, an
`index.md` per directory, and links between related concepts. It is published at `/okf/`
and as `/napcore-tools-okf.zip`.

**Key Files:**
- `docs/.vitepress/core/okf/okfBundle.ts` - builds the bundle as a `Map` of bundle-relative
  path to file contents; `okfBundle(siteUrl, input?)` takes injectable input for tests
- `docs/.vitepress/core/okf/zipArchive.ts` - dependency-free zip writer with fixed
  timestamps, so unchanged content gives a byte-identical archive
- `docs/.vitepress/buildEnd.ts` - writes the tree and the zip into the build output
- `docs/.vitepress/plugins/okfDevPlugin.ts` - serves the same paths under `npm run dev`
- `docs/.vitepress/core/config/site.ts` - `siteUrl` (from `SITE_URL`), shared with the RSS feed

**Rules:**
- The bundle reads the data loaders' `load()` functions, so it has no data of its own
- Catalogue fields stay in frontmatter under their own names, and a new `Tool` field is
  exported without any change here; null and empty values are dropped
- A field named like an OKF key is exported as `catalogue_<key>` (`status` →
  `catalogue_status`, `type` → `catalogue_type`), because OKF gives those keys its own meaning
- Hand-written tool bodies go through `portableMarkdown()`: components replaced, `:::`
  containers turned into blockquotes, headings raised one level, site links rewritten
- Links between concepts are bundle-absolute (`/tools/motis.md`); other site links become
  full URLs
- There is no `log.md` and no `generated.at` timestamp; a timestamp would make the zip
  differ on every build
- A page that links to a `.md` file of the bundle must use
  `<a :href="withBase('/okf/index.md')" target="_self">`: VitePress rewrites a Markdown
  link to a `.md` file into `.html`, and without a `target` attribute the client router
  takes the click and goes to `index.md.html`. The same holds for `/feed.rss`, which
  opens in a new tab (`target="_blank"`)

## File Organization

```
docs/
├── .vitepress/
│   ├── theme/
│   │   ├── components/
│   │   │   ├── blog/       # Blog-specific components
│   │   │   │   ├── BlogCard.vue
│   │   │   │   ├── BlogGrid.vue
│   │   │   │   ├── BlogPostMeta.vue
│   │   │   │   ├── BlogTagFilter.vue
│   │   │   │   └── BlogPreviewBanner.vue
│   │   │   └── ...         # Other components
│   │   ├── index.ts        # Theme customization
│   │   ├── custom.css      # NAPCORE branding
│   │   └── blog.css        # Blog-specific styles
│   ├── core/
│   │   ├── config/         # sidebar.ts, site.ts
│   │   ├── data-loaders/   # tools, stats, blog, categories, standards, blogTags
│   │   ├── metadata/       # Client-safe wrappers over the loaders' data
│   │   ├── validation/     # Frontmatter and YAML validators
│   │   ├── okf/            # OKF bundle and zip writer
│   │   ├── llms/           # llms.txt export
│   │   └── utils/          # tagResolver, postVisibility, …
│   ├── plugins/            # Markdown and dev server plugins
│   ├── config.ts           # VitePress configuration
│   └── buildEnd.ts         # RSS feed and OKF bundle generation
├── data/                   # categories.yaml, standards.yaml, blogTags.yaml, publiccode registry
├── tools/                  # Tool documentation pages
├── categories/             # Category pages
└── blog/                   # Blog
    ├── index.md            # Blog listing page
    └── posts/              # Blog post markdown files
        ├── YYYY-MM-DD-post-slug.md
        └── ...
```

## Common Workflows

### Adding a New Tool

1. Create `docs/tools/tool-name.md` with frontmatter, including `document: tool`
2. Write the body (the title, description blockquote, and `<QuickInfo />` are auto-injected)
3. End the page with `<ToolMetadata />`
4. Tool automatically appears in catalogue and category pages
5. Validation runs automatically during build

See `TOOLS.md` (hand-crafted pages) and `PUBLICCODE.md` (registry tools) for the full
contributor guides.

### Adding a New Category

Categories follow the same data-driven model as standards: YAML metadata → dynamic
generated page → optional hand-crafted `.md` prose overlay.

1. Add an entry to `docs/data/categories.yaml`, keyed by slug, with
   `title`/`icon`/`description` and optional `related` slugs. YAML key order is the
   display order in `CategoryGrid` and the sidebar.
2. That's it: the category appears in all components/configs, and a page is generated
   at `/categories/<slug>` automatically (via `docs/categories/[category].paths.ts`).
3. Optional: add a hand-crafted `docs/categories/<slug>.md` for prose. A static `.md`
   takes precedence over the generated route (the dynamic route excludes any slug that
   has one), so write prose only when you want more than the default template.
4. Validation runs automatically during build; a malformed `categories.yaml` fails a
   production build (`reportParseError`).

Note: `docs/.vitepress/core/metadata/categories.ts` is a client-safe wrapper exposing
`CATEGORIES` etc. from the loader's virtual `data`. Build/config-context consumers
(sidebar, validation, other `.data.ts` loaders) must read `categoriesDataLoader.load()`
directly instead — esbuild bundles those without VitePress's `data` resolution.

### Creating a Blog Post

1. Create `docs/blog/posts/YYYY-MM-DD-post-slug.md` with frontmatter
2. Add `<BlogPostMeta />` at the top of the post content
3. Write content in markdown
4. Post automatically appears in blog listing (respecting `publishDate`)
5. For scheduled posts: set `publishDate` in frontmatter
6. Preview scheduled posts: `VITE_PREVIEW_MODE=1 npm run docs:dev`

### Modifying QuickInfo Display

Edit `docs/.vitepress/theme/components/tools/ToolQuickInfo.vue` to:
- Add new frontmatter fields to display
- Modify formatting or conditional logic
- Change computed properties for status emojis/labels

## Important Notes

- **Single source of truth**: Tool metadata lives in frontmatter, not duplicated in markdown
- **Extensibility**: QuickInfo component automatically handles new frontmatter fields with `v-if`
- **Type safety**: Always use `Tool` or `Partial<Tool>` for tool-related typing
- **Build validation**: Tool frontmatter is validated at build time via data loaders
- **Styling**: Never use `<style scoped>` directly in Markdown files - use Vue components with scoped styles instead (VitePress performance guideline)
- **Blog posts are searchable**: VitePress automatically indexes blog post markdown files in search
