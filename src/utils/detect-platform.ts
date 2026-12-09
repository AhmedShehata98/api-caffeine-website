export type DesktopPlatform = "Windows" | "Mac" | "Linux";

const PLATFORM_LABELS: Record<DesktopPlatform, string> = {
  Windows: "Windows",
  Mac: "macOS",
  Linux: "Linux",
};

/**
 * Detects the visitor's desktop OS from the user-agent string,
 * returning null on mobile devices or unrecognized platforms.
 */
export function detectClientPlatform(): DesktopPlatform | null {
  const source = navigator.userAgent.toLowerCase();

  // iOS user agents include "like Mac OS X"; exclude mobile platforms before matching desktop OS names.
  if (/android|iphone|ipad|ipod|cros/i.test(source)) return null;
  if (source.includes("win")) return "Windows";
  if (source.includes("mac")) return "Mac";
  if (source.includes("linux")) return "Linux";
  return null;
}

export function formatPlatformLabel(platform: DesktopPlatform): string {
  return PLATFORM_LABELS[platform];
}
