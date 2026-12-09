import assert from "node:assert/strict";
import { test } from "node:test";
import { detectClientPlatform } from "../src/utils/detect-platform.ts";

test("detects desktop platforms from the user agent", () => {
  const cases = [
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Windows"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "Mac"],
    ["Mozilla/5.0 (X11; Linux x86_64)", "Linux"],
    ["Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)", null],
    ["Mozilla/5.0 (Linux; Android 14)", null],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)", null],
    ["Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)", null],
    ["unknown", null],
  ];

  for (const [userAgent, expected] of cases) {
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: { userAgent, userAgentData: { platform: "incorrect" } },
    });
    assert.equal(detectClientPlatform(), expected, userAgent);
  }
});
