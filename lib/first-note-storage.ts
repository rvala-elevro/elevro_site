// Read only in server components and the submission route. Only the boolean
// reaches the browser. A project with no store still serves a playable quiz.
export function quizStorageConfigured() {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
}
