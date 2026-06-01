export function buildPageWindow(page: number, totalPages: number, maxItems = 5) {
  if (totalPages <= maxItems) {
    return Array.from({ length: totalPages }).map((_, index) => index + 1);
  }

  const half = Math.floor(maxItems / 2);
  let start = Math.max(1, page - half);
  const end = Math.min(totalPages, start + maxItems - 1);

  if (end - start + 1 < maxItems) {
    start = Math.max(1, end - maxItems + 1);
  }

  return Array.from({ length: end - start + 1 }).map((_, index) => start + index);
}
