import type { ReleaseAsset } from "../services/github";
import { formatPlatformLabel, type DesktopPlatform } from "./detect-platform.ts";
import { getReleasePlatform } from "./get-release-platform.ts";

export interface DownloadAsset {
  url: string;
  extension: string;
  description: string;
  size: number;
}

export interface PlatformDownload {
  platform: DesktopPlatform;
  label: string;
  /** Default variant first; empty when the release has no build for this platform. */
  assets: DownloadAsset[];
}

/** In order of preference: a platform's first available format is its default download. */
const FORMATS = [
  { extension: ".exe", description: "Installer" },
  { extension: ".msi", description: "MSI package" },
  { extension: ".dmg", description: "Disk image" },
  { extension: ".AppImage", description: "Any distro" },
  { extension: ".deb", description: "Debian / Ubuntu" },
  { extension: ".rpm", description: "Fedora / RHEL" },
  { extension: ".pkg.tar.zst", description: "Arch Linux" },
  { extension: ".tar.gz", description: "Archive" },
  { extension: ".zip", description: "Archive" },
];

/**
 * Groups release assets by desktop platform, skipping files that are not a known package format.
 * Always returns Windows, macOS and Linux, in that order.
 */
export function getPlatformDownloads(assets: ReleaseAsset[]): PlatformDownload[] {
  return (["Windows", "Mac", "Linux"] as const).map((platform) => {
    const candidates = assets.filter(({ name }) => getReleasePlatform(name) === platform);

    return {
      platform,
      label: formatPlatformLabel(platform),
      assets: FORMATS.flatMap(({ extension, description }) =>
        candidates
          .filter(({ name }) => name.toLowerCase().endsWith(extension.toLowerCase()))
          .map(({ browser_download_url, size }) => ({ url: browser_download_url, extension, description, size })),
      ),
    };
  });
}
