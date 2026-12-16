import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const action = readFileSync(join(import.meta.dir, "..", "action.yml"), "utf8");

describe("Tikner 0.0.2 base action compatibility", () => {
  test("passes only the Tikner key, no model address", () => {
    expect(action).toContain("THINKING_AGENTS_LAB_API_KEY:");
    expect(action).not.toMatch(/litellm|proxy/i);
  });

  test("configures the key and model inputs", () => {
    expect(action).toContain(
      "Your Tikner key (the same key accepted by tikner login)",
    );
    expect(action).toContain("A model offered by Tikner (TIKNER_MODEL)");
  });
});
