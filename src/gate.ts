const EARTHLY_DETAILS = [
  /\boceans?\b/i,
  /\bmountains?\b/i,
  /\bbananas?\b/i,
  /\bseagulls?\b/i,
  /\bmosquito(?:es)?\b/i,
  /\bbeaches?\b/i,
  /\brains?\b/i,
  /\bsnow\b/i,
  /\btrees?\b/i,
  /\bpigeons?\b/i,
  /\bvolcano(?:es)?\b/i,
  /\btides?\b/i,
  /\bmoon\b/i,
  /\bsun\b/i,
];

export function checkReview(text: string): void {
  const characters = Array.from(text).length;
  if (characters < 1 || characters > 600) {
    throw new Error('Review must be 1 to 600 characters.');
  }
  if (!text.trim()) {
    throw new Error('Review must not be blank.');
  }
  if (EARTHLY_DETAILS.filter((detail) => detail.test(text)).length < 3) {
    throw new Error('Review must name at least three concrete earthly details.');
  }
  if (text.includes('!')) {
    throw new Error('Review must not contain exclamation marks.');
  }
}
