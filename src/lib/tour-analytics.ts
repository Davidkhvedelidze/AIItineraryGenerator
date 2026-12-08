/** Accept only clean internal tour URLs so analytics never receives query data. */
export function trackableTourSlug(href: string): string | undefined {
  return href.match(/^\/tours\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/)?.[1];
}
