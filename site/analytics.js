// Website analytics (PostHog EU, project swipeout.app) with a cookie banner.
// - No answer yet, or "No thanks": cookieless counting. Nothing stored in the browser except the choice.
// - "Accept": a first-party cookie so return visits count as the same person, plus autocapture,
//   heatmaps, web vitals and session recordings.
// The swipe deck, paywall and anything marked .ph-no-capture are never captured or recorded, so file
// names, folder names and previews stay out. Events carry counts and rounded sizes only. The Windows
// app sends nothing.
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
    if (e.target.closest("[data-cookie-settings]")) { e.preventDefault(); banner(true); }
  }, true);

  // Keep personal content out of autocapture and recordings.
  const shield = () => document.querySelectorAll("#deckApp, #paywall, [data-ui]").forEach((el) => el.classList.add("ph-no-capture"));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", shield); else shield();

  function banner(force) {
    if (!ph || document.getElementById("cookieBar")) return;
    if (!force && ph.get_explicit_consent_status() !== "pending") return;
    const bar = document.createElement("div");
    bar.id = "cookieBar";
    bar.className = "cookie-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookies");
    bar.innerHTML = '<p>Can we use a cookie to see how people use this site? We never see your files or folder names.</p>'
      + '<div class="cookie-btns"><button type="button" class="btn btn-small" data-c="yes">Accept</button>'
      + '<button type="button" class="link-btn" data-c="no">No thanks</button></div>';
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      if (b.dataset.c === "yes") ph.opt_in_capturing(); else ph.opt_out_capturing();
      bar.remove();
    });
    document.body.append(bar);
  }

  if (local) return;
  const s = document.createElement("script");
  s.src = "https://eu-assets.i.posthog.com/static/array.js";
  s.async = true;
  s.onload = () => {
    window.posthog.init(TOKEN, {
      api_host: "https://eu.i.posthog.com",
      cookieless_mode: "on_reject",
      opt_out_capturing_by_default: true, // count visitors who haven't answered, without cookies
      persistence: "localStorage+cookie",
      person_profiles: "identified_only",
      autocapture: true,
      capture_pageview: true,
      capture_pageleave: true,
      capture_dead_clicks: true,
      capture_heatmaps: true,
      capture_exceptions: true,
      capture_performance: true,
      session_recording: { maskAllInputs: true, blockClass: "ph-no-capture" },
      disable_surveys: true,
      loaded: (p) => {
        p.register({ site: "website" });
        ph = p;
        queue.splice(0).forEach(([ev, pr]) => p.capture(ev, pr));
        banner(false);
      },
    });
  };
  document.head.append(s);
})();
