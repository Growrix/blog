const LINK_KEY_RE = /^[a-z0-9][a-z0-9_-]{1,63}$/;

export function isValidLinkKey(linkKey: string): boolean {
  return LINK_KEY_RE.test(linkKey);
}

export function isAllowlistedDestination(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}
