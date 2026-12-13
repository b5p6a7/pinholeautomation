// Google Analytics 4 for every page of the site.
//
// To turn analytics on, paste your Measurement ID between the quotes below.
// Find it in Google Analytics under Admin > Data streams > your website.
// It looks like "G-XXXXXXXXXX". While it is empty, nothing loads and no cookies are set.
//
// In your Google Analytics account, keep these settings so the privacy and cookie
// policies stay accurate: Google signals off, no Google Ads link, advertising
// data-sharing off, and data retention set to 14 months.
(() => {
  const MEASUREMENT_ID = "G-RJK7LZHC4K";

  if (!MEASUREMENT_ID) return;

  // Visitors whose browser sends Global Privacy Control or Do Not Track are not measured.
  const optedOut =
    navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === "1" ||
    window.doNotTrack === "1";
  if (optedOut) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(s);
})();
