export function getReleasePlatform(name: string) {
  const linuxRegex = /linux|ubuntu/i;
  const windowsRegex = /windows/i;
  const macRegex = /mac|darwin/i;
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
