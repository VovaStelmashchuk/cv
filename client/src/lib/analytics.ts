// Fire-and-forget: analytics must never delay or break a click. `keepalive`
// lets the request survive the navigation an external link triggers.
export function trackEvent(event: string, payload?: Record<string, unknown>) {
  try {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, payload }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // analytics must never break the UI
  }
}

export function trackPageView() {
  const url = new URL(window.location.href);
  const utm = Object.fromEntries(
    [...url.searchParams].filter(([key]) => key.startsWith('utm_') || key === 'ref'),
  );
  trackEvent('page_view', {
    path: url.pathname,
    referrer: document.referrer || null,
    language: navigator.language,
    screen: `${window.screen.width}x${window.screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    ...utm,
  });
}
