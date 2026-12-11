/**
 * Validates the environment variables required for running Tikner Code.
 * tikner reaches its models only through Tikner's proxy, with the Tikner key.
 */
export function validateEnvironmentVariables() {
  if (!process.env.THINKING_AGENTS_LAB_API_KEY) {
    throw new Error(
      "Environment variable validation failed:\n  - THINKING_AGENTS_LAB_API_KEY is required: your Tikner key.",
    );
  }
}
