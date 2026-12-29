// These project sites currently serve a public page that permits embedding.
const livePreviewSites = new Set([
  'https://ai.atechleb.com/',
  'https://alifares.atechleb.com/',
  'https://computechsleb.com/',
  'https://drsohafneich.syc-company.com/',
  'https://pos.atechleb.com/',
  'https://sabrinanews.com/',
  'https://tarek.atechleb.com/',
  'https://www.akramslab.online/',
]);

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

export function supportsLivePreview(website: URL): boolean {
  return livePreviewSites.has(website.href);
}
