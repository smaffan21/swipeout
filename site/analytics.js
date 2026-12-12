// Cookieless website analytics (PostHog EU, project swipeout.app). Nothing is stored in the browser,
// no person profiles, no autocapture or recordings. Events carry only counts, rounded sizes and which
// button was used: never file names, paths or contents. The Windows app sends nothing.
(() => {
  const TOKEN = "phc_srjrECnPwHpTNMuTyBJHwXQcmpjjGcGV8XzzssLJotih";
  const queue = [];
  let ph = null;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  // Rounded buckets so a size or count can't single anyone out.
  const bucket = (n, steps) => { for (const s of steps) if (n < s) return "<" + s; return ">=" + steps[steps.length - 1]; };
  window.swipeoutBuckets = {
    files: (n) => bucket(n, [10, 100, 1000, 10000, 100000]),
    mb: (bytes) => bucket(bytes / 1048576, [10, 100, 1000, 10000, 100000]),
  };

  window.swipeoutTrack = (event, props = {}) => {
    if (local) return;
    if (ph) ph.capture(event, props); else queue.push([event, props]);
  };

  // Any element with data-cta counts as a click on that button or link.
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-cta]");
    if (el) window.swipeoutTrack("cta clicked", { cta: el.dataset.cta, path: location.pathname });
  }, true);

  if (local) return;
  const s = document.createElement("script");
  s.src = "https://eu-assets.i.posthog.com/static/array.js";
  s.async = true;
  s.onload = () => {
    window.posthog.init(TOKEN, {
      api_host: "https://eu.i.posthog.com",
      cookieless_mode: "always",
      persistence: "memory",
      person_profiles: "never",
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: true,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      request_batching: false,
      loaded: (p) => {
        p.register({ site: "website" });
        ph = p;
        queue.splice(0).forEach(([ev, pr]) => p.capture(ev, pr));
      },
    });
  };
  document.head.append(s);
})();
