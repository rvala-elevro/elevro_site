// This is read by the two static pages at build time and by the API at runtime.
// Never reuse another app's generic DATABASE_URL or expose the URL to clients.
export function quizStorageConfigured() {
  return Boolean(process.env.QUIZ_DATABASE_URL);
}

// Resolve the legacy TLS aliases before pg parses the URL and emits a warning.
// Require certificate and hostname checks on Vercel, including passwordless URLs.
export function quizConnectionString(raw: string, hosted: boolean) {
  const url = new URL(raw);
  const mode = url.searchParams.get("sslmode");
  if (hosted || mode === "prefer" || mode === "require" || mode === "verify-ca") {
    url.searchParams.set("sslmode", "verify-full");
  }
  return url.href;
}
