/**
 * Renders `description.[lang].longDescription` of a publiccode.yml to HTML.
 *
 * The standard defines the value as CommonMark, kept to basic formatting
 * (italic, bold, bullet points and links), and lets consumers render only that
 * subset. The text comes from a third-party repository, so this renderer:
 *
 * - starts from markdown-it's `zero` preset and enables only paragraphs, lists,
 *   emphasis, links and inline code; anything else stays literal text
 * - leaves raw HTML escaped (`html: false`), so no tag reaches the page
 * - keeps only http(s) and mailto links, and points paths relative to the
 *   repository at the file on GitHub; other links are reduced to their text
 *
 * Build-time only: it runs in the dynamic route loader, not in the browser.
 */

import MarkdownIt from 'markdown-it';
import type Token from 'markdown-it/lib/token.mjs';
import { resolvePubliccodeLink } from './publiccodeUrls';

interface RenderEnv {
  repository?: string;
}

const md = new MarkdownIt('zero', { html: false, linkify: false, typographer: false }).enable([
  'list',
  'reference',
  'newline',
  'escape',
  'backticks',
  'emphasis',
  'link',
  'autolink',
  'entity',
]);

// Resolve each link against the repository; drop the link (keeping its text) when that fails.
md.core.ruler.push('publiccode_links', (state) => {
  const env = state.env as RenderEnv;
  for (const block of state.tokens) {
    if (block.type !== 'inline' || !block.children) continue;
    const kept: Token[] = [];
    const dropped: boolean[] = []; // CommonMark links do not nest, but pair open and close anyway
    for (const token of block.children) {
      if (token.type === 'link_open') {
        const href = resolvePubliccodeLink(token.attrGet('href') ?? '', env.repository);
        dropped.push(href === null);
        if (href === null) continue;
        token.attrSet('href', href);
        token.attrSet('target', '_blank');
        token.attrSet('rel', 'noopener noreferrer');
      } else if (token.type === 'link_close' && dropped.pop()) {
        continue;
      }
      kept.push(token);
    }
    block.children = kept;
  }
});

/** HTML for a publiccode.yml `longDescription`, with relative links resolved against `repository`. */
export function renderPubliccodeMarkdown(text: string, repository?: string): string {
  return md.render(text, { repository } satisfies RenderEnv);
}
