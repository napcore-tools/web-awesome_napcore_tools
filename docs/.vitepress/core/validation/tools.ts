/**
 * Tool Front Matter Validation
 *
 * Validates tool metadata to catch typos and invalid data early.
 * This module is designed to grow as validation requirements expand.
 */

import fs from 'fs';
import categoriesDataLoader from '../data-loaders/categories.data';
import type { Tool } from '../data-loaders/tools.data';
import { validateStandards } from './standards';
import { TOOL_MATURITIES, TOOL_STATUSES } from '../utils/toolStatus';
import { type ValidationError, type ValidationResult, handleValidationResult } from './utils';

// Validation cache - maps filename to last modification time (mtime)
// Stored in Node.js global object to ensure single cache across all module instances
// (VitePress may load this module multiple times in separate contexts)
interface GlobalWithCache {
  __toolValidationCache?: Map<string, number>;
}
const globalWithCache = global as unknown as GlobalWithCache;
if (!globalWithCache.__toolValidationCache) {
  globalWithCache.__toolValidationCache = new Map<string, number>();
}
const validationCache: Map<string, number> = globalWithCache.__toolValidationCache;

const VALID_STATUSES: readonly string[] = TOOL_STATUSES;
const VALID_MATURITIES: readonly string[] = TOOL_MATURITIES;

/**
 * Validate tool categories against defined CATEGORIES
 *
 * @param tool - Partial tool object containing categories field
 * @param _filename - Filename for error reporting (unused)
 * @returns Array of validation errors and warnings (empty if valid)
 */
function validateCategories(tool: Partial<Tool>, _filename: string): ValidationError[] {
  const errors: ValidationError[] = [];
  // Load category slugs from the data loader (not metadata/categories' CATEGORIES,
  // whose virtual `data` export cannot be bundled into the VitePress config), the
  // same way validateStandards reads standards. See validation/standards.ts.
  const validCategorySlugs = new Set(Object.keys(categoriesDataLoader.load()));

  // Check if categories field exists
  if (!tool.categories) {
    errors.push({
      field: 'categories',
      message: 'Missing required field "categories"',
      severity: 'error',
    });
    return errors;
  }

  // Check if categories is an array
  if (!Array.isArray(tool.categories)) {
    errors.push({
      field: 'categories',
      message: 'Field "categories" must be an array',
      severity: 'error',
    });
    return errors;
  }

  // Warn if categories array is empty
  if (tool.categories.length === 0) {
    errors.push({
      field: 'categories',
      message: 'Categories array is empty - tool will not appear in any category',
      severity: 'warning',
    });
    return errors;
  }

  // Check for invalid category slugs
  const invalidCategories = tool.categories.filter((cat: string) => !validCategorySlugs.has(cat));
  if (invalidCategories.length > 0) {
    const validList = Array.from(validCategorySlugs).join(', ');
    errors.push({
      field: 'categories',
      message: `Invalid categories: ${invalidCategories.join(', ')}\n   Valid categories are: ${validList}`,
      severity: 'error',
    });
  }

  // Check for duplicate categories
  const uniqueCategories = new Set(tool.categories);
  if (uniqueCategories.size < tool.categories.length) {
    const duplicates = tool.categories.filter((cat: string, index: number) => tool.categories?.indexOf(cat) !== index);
    errors.push({
      field: 'categories',
      message: `Duplicate categories found: ${[...new Set(duplicates)].join(', ')}`,
      severity: 'warning',
    });
  }

  return errors;
}

/**
 * Validate required fields are present and non-empty
 *
 * @param tool - Partial tool object to validate
 * @param _filename - Filename for error reporting (unused)
 * @returns Array of validation errors (empty if valid)
 */
function validateRequiredFields(tool: Partial<Tool>, _filename: string): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check title
  if (!tool.title?.trim()) {
    errors.push({
      field: 'title',
      message: 'Missing or empty required field "title"',
      severity: 'error',
    });
  }

  // Check description
  if (!tool.description?.trim()) {
    errors.push({
      field: 'description',
      message: 'Missing or empty required field "description"',
      severity: 'error',
    });
  }

  return errors;
}

/**
 * Validate status field
 *
 * @param tool - Partial tool object containing status field
 * @param _filename - Filename for error reporting (unused)
 * @returns Array of validation errors and warnings (empty if valid)
 */
function validateStatus(tool: Partial<Tool>, _filename: string): ValidationError[] {
  const errors: ValidationError[] = [];

  // Status is optional, but if present should be valid
  if (tool.status) {
    if (!VALID_STATUSES.includes(tool.status)) {
      errors.push({
        field: 'status',
        message: `Invalid status "${tool.status}". Valid values: ${VALID_STATUSES.join(', ')}`,
        severity: 'error',
      });
    }
  } else {
    errors.push({
      field: 'status',
      message: `Missing status field. Recommended values: ${VALID_STATUSES.join(', ')}`,
      severity: 'warning',
    });
  }

  return errors;
}

/**
 * Validate the optional maturity field
 *
 * @param tool - Partial tool object containing maturity field
 * @returns Array of validation errors (empty if valid or absent)
 */
function validateMaturity(tool: Partial<Tool>): ValidationError[] {
  if (tool.maturity == null || VALID_MATURITIES.includes(tool.maturity)) return [];
  return [
    {
      field: 'maturity',
      message: `Invalid maturity "${tool.maturity}". Valid values: ${VALID_MATURITIES.join(', ')}`,
      severity: 'error',
    },
  ];
}

/**
 * Main validation function - aggregates all validations
 *
 * @param tool - Partial tool object to validate
 * @param filename - Filename for error reporting
 * @returns Validation result with errors and warnings
 */
export function validateTool(tool: Partial<Tool>, filename: string): ValidationResult {
  const allErrors: ValidationError[] = [];

  // Run all validations
  allErrors.push(...validateRequiredFields(tool, filename));
  allErrors.push(...validateCategories(tool, filename));
  allErrors.push(...validateStatus(tool, filename));
  allErrors.push(...validateMaturity(tool));
  allErrors.push(...validateStandards(tool, filename));

  // Separate errors and warnings
  const errors = allErrors.filter((e) => e.severity === 'error');
  const warnings = allErrors.filter((e) => e.severity === 'warning');

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate a single registry override block.
 * All fields are optional in an override, so only fields that are present are checked.
 */
export function validateRegistryOverride(slug: string, override: Partial<Omit<Tool, 'slug'>>): ValidationResult {
  const allErrors: ValidationError[] = [];

  if (override.categories !== undefined) {
    allErrors.push(...validateCategories(override, slug));
  }
  if (override.standards !== undefined) {
    allErrors.push(...validateStandards(override, slug));
  }
  if (override.status !== undefined) {
    allErrors.push(...validateStatus(override, slug));
  }
  allErrors.push(...validateMaturity(override));

  const errors = allErrors.filter((e) => e.severity === 'error');
  const warnings = allErrors.filter((e) => e.severity === 'warning');
  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Validate all overrides in the registry file, with mtime-based caching to avoid
 * duplicate log lines when VitePress re-invokes the data loader on watch events.
 * Uses the same global cache as tool validation — registry path is the cache key.
 */
export function validateRegistryWithCache(
  registryPath: string,
  registry: Record<string, { 'napcore-tools'?: Partial<Omit<Tool, 'slug'>> }>
): void {
  if (!fs.existsSync(registryPath)) return;

  const mtime = fs.statSync(registryPath).mtimeMs;
  const cacheKey = `registry:${registryPath}`;
  if (validationCache.get(cacheKey) === mtime) return;

  for (const [slug, entry] of Object.entries(registry)) {
    if (entry['napcore-tools']) {
      const result = validateRegistryOverride(slug, entry['napcore-tools']);
      handleValidationResult(`publiccode-registry.yaml → ${slug}`, result);
    }
  }

  validationCache.set(cacheKey, mtime);
}

/**
 * Validate tool with mtime-based caching
 *
 * Checks if file has been modified since last validation.
 * If unchanged, skips validation to prevent duplicate messages.
 * If changed or new, runs full validation.
 *
 * @param tool - Tool front matter data
 * @param filename - Tool filename (e.g., 'datex-browser.md')
 * @param filepath - Full path to tool file (for mtime check)
 * @returns ValidationResult
 */
export function validateToolWithCache(tool: Partial<Tool>, filename: string, filepath: string): ValidationResult {
  // Get file modification time
  const stats = fs.statSync(filepath);
  const mtime = stats.mtimeMs;
  const cachedMtime = validationCache.get(filename);

  // Check if file unchanged since last validation
  if (cachedMtime === mtime) {
    // File not modified - skip validation, assume previously valid
    return { valid: true, errors: [], warnings: [] };
  }

  // File is new or modified - run full validation
  const result = validateTool(tool, filename);
  handleValidationResult(filename, result);

  // Cache the mtime for next check
  validationCache.set(filename, mtime);

  return result;
}
