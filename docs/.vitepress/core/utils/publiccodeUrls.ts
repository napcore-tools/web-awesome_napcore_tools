/**
 * URLs derived from a publiccode.yml for its generated tool page.
 *
 * The standard allows `logo` and `screenshots` to be paths relative to the
 * tool's repository, and `url` may end in `.git`. Used as they are, a relative
 * path resolves against our site and a `.git` URL breaks the raw file link.
 */

const RAW_HOST = 'https://raw.githubusercontent.com';

/** Owner and repository name of a GitHub repository URL, with any `.git` suffix removed. */
export function githubRepo(url: string | undefined): { owner: string; repo: string } | null {
  const m = url?.match(/^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/i);
  return m ? { owner: m[1], repo: m[2] } : null;
}

/** GitHub blob URLs point to an HTML viewer, not the file: rewrite them to raw.githubusercontent.com. */
export function githubBlobToRaw(url: string): string {
  const m = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
  return m ? `${RAW_HOST}/${m[1]}/${m[2]}/${m[3]}` : url;
}

/**
 * Direct link to the publiccode.yml at the root of a GitHub repository. `HEAD`
 * resolves to the default branch, so we need not know whether it is main or
 * master. Null for other hosts.
 */
export function publiccodeFileUrl(repository: string | undefined): string | null {
  const gh = githubRepo(repository);
  return gh ? `${RAW_HOST}/${gh.owner}/${gh.repo}/HEAD/publiccode.yml` : null;
}

/**
 * Resolves a `logo` or `screenshots` value to a URL the browser can load.
 * Absolute http(s) URLs are kept (GitHub blob URLs become raw ones); a path
 * relative to the repository becomes a raw file URL on its default branch.
 * Null when the path cannot be resolved: a non-GitHub repository, a
 * protocol-relative URL, or a path that climbs out of the repository with `..`.
 */
export function resolvePubliccodeAsset(value: string, repository: string | undefined): string | null {
  if (/^https?:\/\//i.test(value)) return githubBlobToRaw(value);
  if (value.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(value)) return null;

  const path = value.replace(/^\.?\//, '');
  if (!path || path.split('/').includes('..')) return null;

  const gh = githubRepo(repository);
  return gh ? `${RAW_HOST}/${gh.owner}/${gh.repo}/HEAD/${path}` : null;
}
