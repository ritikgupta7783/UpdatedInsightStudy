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
    send_page_view: false,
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

export function trackPageView(pathname) {
  if (!window.__insightStudyAnalyticsInitialized || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "page_view", {
    page_title: "Insight Study",
    page_location: `${window.location.origin}${pathname}`,
    page_path: pathname,
  });
}
