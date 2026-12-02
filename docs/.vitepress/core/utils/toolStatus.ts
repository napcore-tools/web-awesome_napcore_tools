/**
 * Display vocabulary for a tool's two lifecycle fields:
 *
 * - `status` says whether the tool is still looked after (active, maintenance, deprecated).
 * - `maturity` says how far it has come (concept, development, beta, stable). It follows
 *   publiccode.yml `developmentStatus`, minus `obsolete`, which maps to `status: deprecated`.
 *
 * Plain module, safe to import from both client components and build-time code.
 */

export const TOOL_STATUSES = ['active', 'maintenance', 'deprecated'] as const;
export const TOOL_MATURITIES = ['concept', 'development', 'beta', 'stable'] as const;

const STATUS_DISPLAY: Record<string, { emoji: string; label: string }> = {
  active: { emoji: '🟢', label: 'Active' },
  maintenance: { emoji: '🟡', label: 'Maintenance' },
  deprecated: { emoji: '🔴', label: 'Deprecated' },
};

const MATURITY_LABELS: Record<string, string> = {
  concept: 'Concept',
  development: 'In development',
  beta: 'Beta',
  stable: 'Stable',
};

/** Emoji and label for a status, e.g. `{ emoji: '🔴', label: 'Deprecated' }`. */
export function statusDisplay(status: string | undefined): { emoji: string; label: string } {
  return (status && STATUS_DISPLAY[status]) || { emoji: '⚪', label: 'Unknown' };
}

/** Label for a maturity, e.g. "Beta"; an unknown value is returned as written. */
export function maturityLabel(maturity: string | undefined): string {
  return (maturity && MATURITY_LABELS[maturity]) || maturity || '';
}

/** True when the maturity is worth pointing out: set, and anything but `stable`. */
export function showMaturity(maturity: string | undefined): boolean {
  return !!maturity && maturity !== 'stable';
}
