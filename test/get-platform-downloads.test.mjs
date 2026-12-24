import assert from "node:assert/strict";
import { test } from "node:test";
import { getPlatformDownloads } from "../src/utils/get-platform-downloads.ts";

const asset = (name) => ({ name, size: 1, browser_download_url: `https://example.test/${name}` });
const extensions = (names) =>
  getPlatformDownloads(names.map(asset)).map((item) => [item.label, item.assets.map(({ extension }) => extension)]);

test("lists every variant per platform when file names carry no OS name", () => {
  assert.deepEqual(
    extensions([
      "api-caffeine-3.0.1-1-x86_64.pkg.tar.zst",
      "API.Caffeine-3.0.1-1.x86_64.rpm",
      "API.Caffeine_3.0.1_aarch64.dmg",
      "API.Caffeine_3.0.1_amd64.AppImage",
      "API.Caffeine_3.0.1_amd64.deb",
      "API.Caffeine_3.0.1_x64-setup.exe",
      "API.Caffeine_3.0.1_x64_en-US.msi",
    ]),
    [
      ["Windows", [".exe", ".msi"]],
      ["macOS", [".dmg"]],
      ["Linux", [".AppImage", ".deb", ".rpm", ".pkg.tar.zst"]],
    ],
  );
});

test("uses archives when a release has no installers", () => {
  assert.deepEqual(extensions(["app-v2.0-linux.zip", "app-v2.0-macos.zip", "app-v2.0-windows.zip"]), [
    ["Windows", [".zip"]],
    ["macOS", [".zip"]],
    ["Linux", [".zip"]],
  ]);
});

test("lists installers before archives", () => {
  assert.deepEqual(
    extensions(["windows.zip", "windows.exe", "macos.zip", "macos.dmg", "linux.zip", "linux.tar.gz"]),
    [
      ["Windows", [".exe", ".zip"]],
      ["macOS", [".dmg", ".zip"]],
      ["Linux", [".tar.gz", ".zip"]],
    ],
  );
});

test("returns no assets for platforms without a build", () => {
  assert.deepEqual(extensions(["windows.zip"]), [
    ["Windows", [".zip"]],
    ["macOS", []],
    ["Linux", []],
  ]);
});

test("skips signatures and updater metadata", () => {
  assert.deepEqual(extensions(["windows.exe", "windows.exe.sig", "windows.json", "latest.json"]), [
    ["Windows", [".exe"]],
    ["macOS", []],
    ["Linux", []],
  ]);
});
