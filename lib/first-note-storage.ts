// This is read by the two static pages at build time and by the API at runtime.
// Never reuse another app's generic DATABASE_URL or expose the URL to clients.
export function quizStorageConfigured() {
  return Boolean(process.env.QUIZ_DATABASE_URL);
}
