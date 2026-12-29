const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

const productionHosts = new Set(["insightstudy.in", "www.insightstudy.in"]);

export function initializeAnalytics() {
  if (
    !import.meta.env.PROD ||
    !measurementId ||
    typeof window === "undefined" ||
    !productionHosts.has(window.location.hostname) ||
    window.__insightStudyAnalyticsInitialized
  ) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.id = "google-analytics-gtag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.__insightStudyAnalyticsInitialized = true;
}
