import type { ReleaseAsset } from "../services/github";
import { formatPlatformLabel, type DesktopPlatform } from "./detect-platform.ts";
import { getReleasePlatform } from "./get-release-platform.ts";

export interface PlatformDownload {
  platform: DesktopPlatform;
  label: string;
  /** Null when the release has no build for this platform. */
  asset: { url: string; extension: string; size: number } | null;
}

const PREFERRED_EXTENSION: Record<DesktopPlatform, RegExp> = {
  Windows: /\.exe$/i,
  Mac: /\.dmg$/i,
  Linux: /\.(appimage|deb|tar\.gz)$/i,
};

/**
 * Picks one asset per desktop platform, preferring a native installer over an archive.
 * Always returns Windows, macOS and Linux, in that order.
 */
export function getPlatformDownloads(assets: ReleaseAsset[]): PlatformDownload[] {
  return (["Windows", "Mac", "Linux"] as const).map((platform) => {
    const candidates = assets.filter(({ name }) => getReleasePlatform(name) === platform);
    const asset =
      candidates.find(({ name }) => PREFERRED_EXTENSION[platform].test(name)) ?? candidates[0];

    return {
      platform,
      label: formatPlatformLabel(platform),
      asset: asset
        ? {
            url: asset.browser_download_url,
            extension: asset.name.match(/\.(tar\.gz|[a-z0-9]+)$/i)?.[0] ?? "",
            size: asset.size,
          }
        : null,
    };
  });
}
