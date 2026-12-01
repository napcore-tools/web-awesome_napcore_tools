import { describe, expect, it } from 'vitest';
import { renderPubliccodeMarkdown } from '@/core/utils/publiccodeMarkdown';

const REPO = 'https://github.com/Graphmasters/nap-roadworks-viewer.git';
const render = (text: string) => renderPubliccodeMarkdown(text, REPO).trim();

describe('renderPubliccodeMarkdown', () => {
  it('renders paragraphs, bullet points, bold and italic', () => {
    const html = render('First paragraph.\n\n- **Check:** well-formedness\n- *Map* view\n\nLast paragraph.');
    expect(html).toBe(
      '<p>First paragraph.</p>\n<ul>\n<li><strong>Check:</strong> well-formedness</li>\n' +
        '<li><em>Map</em> view</li>\n</ul>\n<p>Last paragraph.</p>'
    );
  });

  it('renders numbered lists and inline code', () => {
    expect(render('1. Run `npm ci`\n2. Done')).toBe('<ol>\n<li>Run <code>npm ci</code></li>\n<li>Done</li>\n</ol>');
  });

  it('opens external links in a new tab', () => {
    expect(render('See [the docs](https://example.org/docs).')).toBe(
      '<p>See <a href="https://example.org/docs" target="_blank" rel="noopener noreferrer">the docs</a>.</p>'
    );
  });

  it('points links relative to the repository at the file on GitHub', () => {
    expect(render('[licence](LICENSE)')).toContain(
      'href="https://github.com/Graphmasters/nap-roadworks-viewer/blob/HEAD/LICENSE"'
    );
  });

  it.each([
    ['an anchor', '[usage](#usage)'],
    ['a path out of the repository', '[x](../other/file.md)'],
    ['a javascript: URL', '[x](javascript:alert(1))'],
  ])('keeps only the text of %s', (_name, text) => {
    expect(render(text)).not.toContain('<a');
  });

  it('drops relative links when the repository is not on GitHub', () => {
    expect(renderPubliccodeMarkdown('[licence](LICENSE)', 'https://gitlab.com/o/r').trim()).toBe('<p>licence</p>');
  });

  it('escapes raw HTML', () => {
    const html = render('<script>alert(1)</script> <img src=x onerror=alert(1)>');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;script&gt;');
  });

  it('leaves formatting outside the subset as text', () => {
    expect(render('# Heading')).toBe('<p># Heading</p>');
    expect(render('![logo](logo.png)')).not.toContain('<img');
    expect(render('> quote')).toBe('<p>&gt; quote</p>');
  });

  it('keeps Vue template syntax as plain text', () => {
    expect(render('{{ 1 + 1 }}')).toBe('<p>{{ 1 + 1 }}</p>');
  });
});
