'use strict';

/**
 * Escapes a single CSV cell and neutralizes spreadsheet formula injection
 * (OWASP CWE-1236) for leading =, +, -, @, tab, or carriage return.
 */
function sanitizeCsvCell(val) {
  const raw = String(val ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

/**
 * Strips quotes, control characters, and path separators for safe
 * Content-Disposition attachment filenames.
 */
function sanitizeFilename(name) {
  return String(name ?? 'download')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 120);
}

module.exports = { sanitizeCsvCell, sanitizeFilename };
