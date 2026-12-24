export function getReleasePlatform(name: string) {
  const linuxRegex = /linux|ubuntu|\.(appimage|deb|rpm|pkg\.tar\.zst)$/i;
  const windowsRegex = /windows|\.(exe|msi)$/i;
  const macRegex = /mac|darwin|\.dmg$/i;
  switch (true) {
    case linuxRegex.test(name):
      return "Linux";
    case windowsRegex.test(name):
      return "Windows";
    case macRegex.test(name):
      return "Mac";
    default:
      return "Unknown";
  }
}
