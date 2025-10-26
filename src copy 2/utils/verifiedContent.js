import verifiedData from '../data/verified.json';

// Stop words to ignore during keyword extraction
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
  'to', 'was', 'will', 'with', 'what', 'when', 'where', 'who', 'how',
  'i', 'my', 'me', 'do', 'should', 'can', 'could', 'would', 'if', 'there',
  'about', 'during', 'after', 'before', 'have', 'had', 'need', 'help'
]);

/**
 * Extract keywords from user question
 */
export function extractKeywords(question) {
  return question
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ') // Remove punctuation
    .split(/\s+/)
    .filter(word => word.length > 2 && !STOP_WORDS.has(word));
}

/**
 * Search verified content for matches
 * Returns: { match: verifiedEntry | null, score: number, relatedEntries: [] }
 */
export function searchVerifiedContent(question) {
  const userKeywords = extractKeywords(question);
  const results = [];

  // Score each verified entry
  for (const [key, entry] of Object.entries(verifiedData)) {
    let score = 0;

    // Check how many user keywords match entry keywords
    for (const userKeyword of userKeywords) {
      for (const entryKeyword of entry.keywords) {
        if (entryKeyword.includes(userKeyword) || userKeyword.includes(entryKeyword)) {
          score += 2; // Strong match
        }
      }

      // Check title match
      if (entry.title.toLowerCase().includes(userKeyword)) {
        score += 1;
      }
    }

    if (score > 0) {
      results.push({ key, entry, score });
    }
  }

  // Sort by score descending
  results.sort((a, b) => b.score - a.score);

  // Return verified match if score is high enough
  const topResult = results[0];
  const hasStrongMatch = topResult && topResult.score >= 2;

  return {
    match: hasStrongMatch ? topResult.entry : null,
    score: topResult?.score || 0,
    relatedEntries: results.slice(0, 3).map(r => r.entry) // Top 3 related entries
  };
}

/**
 * Format verified content for AI context injection
 */
export function formatContextForAI(entries) {
  if (!entries || entries.length === 0) return '';

  const contextParts = entries.map(entry => {
    return `**${entry.title}** (Verified - ${entry.source}):\n${entry.protocol}`;
  });

  return contextParts.join('\n\n---\n\n');
}

/**
 * Get all verified content titles for suggestions
 */
export function getAllTopics() {
  return Object.values(verifiedData).map(entry => entry.title);
}
