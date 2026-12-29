export function getProjectWebsite(value?: string): URL | undefined {
  const website = value?.trim();
  if (!website) return;

  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(website) ? website : `https://${website}`);
    if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    // An invalid website URL is treated as missing.
  }
}
