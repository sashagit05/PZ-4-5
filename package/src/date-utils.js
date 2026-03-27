/**
 * Date manipulation utilities
 */

/**
 * Format a date as a string.
 * @param {Date} date - The date to format
 * @param {string} [format='YYYY-MM-DD'] - Format string (YYYY=year, MM=month, DD=day, HH=hours, mm=minutes, ss=seconds)
 * @returns {string}
 */
function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  const tokens = {
    YYYY: d.getFullYear(),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
  };
  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, (m) => tokens[m] ?? m);
}

/**
 * Add days to a date.
 * @param {Date} date - Base date
 * @param {number} days - Number of days to add (negative to subtract)
 * @returns {Date} New date (does not mutate original)
 */
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Add months to a date.
 * @param {Date} date - Base date
 * @param {number} months - Number of months to add (negative to subtract)
 * @returns {Date} New date (does not mutate original)
 */
function addMonths(date, months) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

/**
 * Add years to a date.
 * @param {Date} date - Base date
 * @param {number} years - Number of years to add (negative to subtract)
 * @returns {Date} New date (does not mutate original)
 */
function addYears(date, years) {
  const result = new Date(date);
  result.setFullYear(result.getFullYear() + years);
  return result;
}

/**
 * Get the difference between two dates in days (date2 - date1).
 * @param {Date} date1 - First date
 * @param {Date} date2 - Second date
 * @returns {number} Number of full days between dates
 */
function diffInDays(date1, date2) {
  const d1 = startOfDay(new Date(date1));
  const d2 = startOfDay(new Date(date2));
  return Math.round((d2 - d1) / (24 * 60 * 60 * 1000));
}

/**
 * Start of day (00:00:00.000) for the given date.
 * @param {Date} date
 * @returns {Date}
 */
function startOfDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

/**
 * End of day (23:59:59.999) for the given date.
 * @param {Date} date
 * @returns {Date}
 */
function endOfDay(date) {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
}

/**
 * Check if two dates are the same calendar day (ignoring time).
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
function isSameDay(date1, date2) {
  return diffInDays(date1, date2) === 0;
}

/**
 * Parse an ISO date string or timestamp into a Date.
 * @param {string|number} input - ISO string (e.g. '2025-02-05') or timestamp
 * @returns {Date}
 */
function parseDate(input) {
  if (typeof input === 'number') return new Date(input);
  return new Date(String(input));
}

/**
 * Get start of month for the given date.
 * @param {Date} date
 * @returns {Date}
 */
function startOfMonth(date) {
  const result = new Date(date);
  result.setDate(1);
  result.setHours(0, 0, 0, 0);
  return result;
}

/**
 * Get end of month (last day 23:59:59.999) for the given date.
 * @param {Date} date
 * @returns {Date}
 */
function endOfMonth(date) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + 1, 0);
  result.setHours(23, 59, 59, 999);
  return result;
}

module.exports = {
  formatDate,
  addDays,
  addMonths,
  addYears,
  diffInDays,
  startOfDay,
  endOfDay,
  isSameDay,
  parseDate,
  startOfMonth,
  endOfMonth,
};
