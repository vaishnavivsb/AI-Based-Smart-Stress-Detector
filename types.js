
export const StressLevel = {
  LOW: 'Low',
  NORMAL: 'Normal',
  HIGH: 'High'
};

/**
 * @typedef {Object} TypingMetrics
 * @property {number} wpm
 * @property {number} variability - Coefficient of variation in inter-key pauses
 * @property {number} averagePause
 * @property {number} timestamp
 */

/**
 * @typedef {Object} StressDataPoint
 * @property {string} timestamp
 * @property {number} score
 * @property {string} level
 */

/**
 * @typedef {Object} ChatMessage
 * @property {'user'|'assistant'} role
 * @property {string} content
 * @property {number} timestamp
 */

/**
 * @typedef {Object} Baseline
 * @property {number} avgWpm
 * @property {number} avgPause
 * @property {number} avgVariability
 * @property {boolean} isEstablished
 */
