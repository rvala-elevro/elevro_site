const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type Campaign = Partial<Record<typeof keys[number], string>>;

// Parse again at the API boundary. Never persist raw URLs, referrers or custom keys.
export function campaignTags(value: unknown): Campaign {
  const tags: Campaign = {};
  if (!value || typeof value !== "object") return tags;
  for (const key of keys) {
    const raw = value instanceof URLSearchParams ? value.get(key) : (value as Record<string, unknown>)[key];
    if (typeof raw !== "string") continue;
    const tag = raw.trim();
    if (/^[\p{L}\p{N}][\p{L}\p{N} ._+-]{0,63}$/u.test(tag)) tags[key] = tag;
  }
  return tags;
}

export function isQuizAttempt(id: unknown): id is string {
  return typeof id === "string" && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id);
}
