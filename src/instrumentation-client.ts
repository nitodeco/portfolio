const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

const initializeAnalytics = async () => {
  if (!posthogKey) {
    return;
  }

  const maybeAnalytics = await import('posthog-js').catch(() => undefined);

  if (!maybeAnalytics) {
    return;
  }

  maybeAnalytics.default.init(posthogKey, {
    api_host: '/relay-portfolio',
    ui_host: 'https://eu.posthog.com',
    defaults: '2025-05-24',
    capture_exceptions: true,
    persistence: 'localStorage',
    debug: process.env.NODE_ENV === 'development',
  });
};

if (posthogKey) {
  if (document.readyState === 'complete') {
    void initializeAnalytics();
  } else {
    window.addEventListener('load', () => void initializeAnalytics(), { once: true });
  }
}
