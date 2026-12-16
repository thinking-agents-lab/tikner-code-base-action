/**
 * Validates the environment variables required for running Tikner Code:
 * the Tikner key, with which tikner reaches its models.
 */
export function validateEnvironmentVariables() {
  if (!process.env.THINKING_AGENTS_LAB_API_KEY) {
    throw new Error(
      "Environment variable validation failed:\n  - THINKING_AGENTS_LAB_API_KEY is required: your Tikner key.",
    );
  }
}
