// Loads .env for standalone scripts (Node 20.12+ built-in loader).
// Imported before payload.config so PAYLOAD_SECRET / DATABASE_URI are set
// before buildConfig() reads them.
try {
  ;(process as unknown as { loadEnvFile: (p?: string) => void }).loadEnvFile('.env')
} catch {
  /* no .env file — rely on existing process.env */
}
