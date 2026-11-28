export function formatDate(dateString: string): string {
  const timestamp = Date.parse(dateString);

  if (Number.isNaN(timestamp)) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(timestamp);
}
