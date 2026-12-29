const compactFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const fullFormatter = new Intl.NumberFormat("en-US");

export function formatViews(count: number): string {
  const safe = Math.max(0, Math.floor(count));
  const formatted =
    safe >= 10_000 ? compactFormatter.format(safe) : fullFormatter.format(safe);
  return `${formatted} ${safe === 1 ? "view" : "views"}`;
}
