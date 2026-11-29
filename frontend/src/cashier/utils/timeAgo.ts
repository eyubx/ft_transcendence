export function formatTimeAgo(createdAt: string): string {
  const created = new Date(createdAt.endsWith("Z") ? createdAt : createdAt + "Z").getTime();
  const now = Date.now();

  const seconds = Math.max(0, Math.floor((now - created) / 1000));

  if (seconds < 60) return `${seconds}s ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days} days ago`;
}

