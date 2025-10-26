/**
 * Format bytes to human-readable format
 */
export function formatBytes(bytes, decimals = 1) {
  if (bytes === 0) return '0 MB';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Format percentage
 */
export function formatPercent(value) {
  return Math.round(value) + '%';
}

/**
 * Format timestamp
 */
export function formatTime(date) {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Parse markdown-style text for display
 * Simple parser for bold, links, and line breaks
 */
export function parseMarkdown(text) {
  if (!text) return '';

  // Convert **bold** to <strong>
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Convert newlines to <br>
  formatted = formatted.replace(/\n/g, '<br/>');

  return formatted;
}
