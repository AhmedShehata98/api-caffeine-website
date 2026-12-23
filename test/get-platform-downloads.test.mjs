import assert from "node:assert/strict";
import { test } from "node:test";
import { getPlatformDownloads } from "../src/utils/get-platform-downloads.ts";

const asset = (name) => ({ name, size: 1, browser_download_url: `https://example.test/${name}` });
const extensions = (names) =>
  getPlatformDownloads(names.map(asset)).map((item) => [item.label, item.asset?.extension ?? null]);

test("uses archives when a release has no installers", () => {
  assert.deepEqual(extensions(["app-v2.0-linux.zip", "app-v2.0-macos.zip", "app-v2.0-windows.zip"]), [
    ["Windows", ".zip"],
    ["macOS", ".zip"],
    ["Linux", ".zip"],
  ]);
});

test("prefers installers over archives", () => {
  assert.deepEqual(
    extensions(["windows.zip", "windows.exe", "macos.zip", "macos.dmg", "linux.zip", "linux.tar.gz"]),
    [
      ["Windows", ".exe"],
      ["macOS", ".dmg"],
      ["Linux", ".tar.gz"],
    ],
  );
});

test("returns a null asset for platforms without a build", () => {
  assert.deepEqual(extensions(["windows.zip"]), [
    ["Windows", ".zip"],
    ["macOS", null],
    ["Linux", null],
  ]);
});
