// Swipeout license keys, checked in the browser with the same public key as the app (licensekey.py).
// A key is SWIPEOUT-<payload>.<signature>; the Worker signs it after a paid checkout.
(() => {
  const PUBLIC_KEY = "P3los4xyveQBeEb1rvQHuw8xx2G6S7hu1fiBZoCsMyU";
  const STORE = "swipeout.key";
  const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat(-s.length & 3)), (c) => c.charCodeAt(0));

  async function check(key) {
    key = String(key || "").replace(/\s+/g, "");
    if (!/^swipeout-/i.test(key)) return null;
    const [p, s] = key.slice(9).split(".");
    if (!p || !s) return null;
    try {
      const pub = await crypto.subtle.importKey("raw", b64(PUBLIC_KEY), { name: "Ed25519" }, false, ["verify"]);
      const payload = b64(p);
      if (!(await crypto.subtle.verify({ name: "Ed25519" }, pub, b64(s), payload))) return null;
      const data = JSON.parse(new TextDecoder().decode(payload));
      return data && data.v === 1 ? data : null;
    } catch {
      return null;
    }
  }

  window.swipeoutLicense = {
    check,
    saved: () => localStorage.getItem(STORE) || "",
    async save(key) {
      const data = await check(key);
      if (data) localStorage.setItem(STORE, key.replace(/\s+/g, ""));
      return data;
    },
  };
})();
