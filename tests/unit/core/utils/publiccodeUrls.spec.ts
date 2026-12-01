import { describe, expect, it } from 'vitest';
import { githubBlobToRaw, githubRepo, publiccodeFileUrl, resolvePubliccodeAsset } from '@/core/utils/publiccodeUrls';

const REPO = 'https://github.com/Graphmasters/nap-roadworks-viewer';
const RAW = 'https://raw.githubusercontent.com/Graphmasters/nap-roadworks-viewer/HEAD';

describe('githubRepo', () => {
  it.each([REPO, `${REPO}/`, `${REPO}.git`, `${REPO}.git/`, 'http://www.github.com/Graphmasters/nap-roadworks-viewer'])(
    'parses %s',
    (url) => {
      expect(githubRepo(url)).toEqual({ owner: 'Graphmasters', repo: 'nap-roadworks-viewer' });
    }
  );

  it('keeps dots inside the repository name', () => {
    expect(githubRepo('https://github.com/owner/repo.js.git')).toEqual({ owner: 'owner', repo: 'repo.js' });
  });

  it.each([undefined, '', 'https://gitlab.com/owner/repo', `${REPO}/tree/main`, 'https://github.com/owner'])(
    'returns null for %s',
    (url) => {
      expect(githubRepo(url)).toBeNull();
    }
  );
});

describe('githubBlobToRaw', () => {
  it('rewrites a blob URL to a raw one', () => {
    expect(githubBlobToRaw('https://github.com/o/r/blob/dev-2.x/doc/logo.svg')).toBe(
      'https://raw.githubusercontent.com/o/r/dev-2.x/doc/logo.svg'
    );
  });

  it('leaves other URLs alone', () => {
    expect(githubBlobToRaw('https://example.org/logo.png')).toBe('https://example.org/logo.png');
  });
});

describe('publiccodeFileUrl', () => {
  it('links to the raw publiccode.yml on the default branch', () => {
    expect(publiccodeFileUrl(REPO)).toBe(`${RAW}/publiccode.yml`);
  });

  it('drops a .git suffix from the repository URL', () => {
    expect(publiccodeFileUrl(`${REPO}.git`)).toBe(`${RAW}/publiccode.yml`);
  });

  it('returns null for a repository not on GitHub', () => {
    expect(publiccodeFileUrl('https://gitlab.com/owner/repo')).toBeNull();
    expect(publiccodeFileUrl(undefined)).toBeNull();
  });
});

describe('resolvePubliccodeAsset', () => {
  it.each(['docs/screenshot.webp', './docs/screenshot.webp', '/docs/screenshot.webp'])(
    'resolves the relative path %s against the repository',
    (path) => {
      expect(resolvePubliccodeAsset(path, `${REPO}.git`)).toBe(`${RAW}/docs/screenshot.webp`);
    }
  );

  it('keeps absolute URLs, rewriting GitHub blob URLs to raw ones', () => {
    expect(resolvePubliccodeAsset('https://example.org/a.png', REPO)).toBe('https://example.org/a.png');
    expect(resolvePubliccodeAsset('https://github.com/o/r/blob/main/a.png', undefined)).toBe(
      'https://raw.githubusercontent.com/o/r/main/a.png'
    );
  });

  it('returns null for a relative path when the repository is not on GitHub', () => {
    expect(resolvePubliccodeAsset('docs/a.png', 'https://gitlab.com/owner/repo')).toBeNull();
    expect(resolvePubliccodeAsset('docs/a.png', undefined)).toBeNull();
  });

  it.each(['//evil.example/a.png', '../other/a.png', 'docs/../../a.png', 'data:image/png;base64,xx', ''])(
    'returns null for %s',
    (value) => {
      expect(resolvePubliccodeAsset(value, REPO)).toBeNull();
    }
  );
});
