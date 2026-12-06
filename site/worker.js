// swipeout.app: static site plus two routes for paying.
//   /buy                          302 to the Polar checkout link
//   /api/license?checkout_id=...  checks the checkout with Polar and returns a signed key (order_id=... for recovery)
//   /key                          recovery page: paste the order ID from the Polar receipt
// Settings (wrangler.jsonc vars and secrets):
//   POLAR_CHECKOUT_URL  var: Polar checkout link. Its success URL must be
//                       https://swipeout.app/thanks?checkout_id={CHECKOUT_ID}
//   POLAR_PRODUCT_ID    var, optional: only checkouts for this product get a key
//   POLAR_API           var, optional: https://sandbox-api.polar.sh for testing
//   POLAR_ACCESS_TOKEN  secret: Polar organization token with checkouts:read and orders:read
//   LICENSE_PRIVATE_JWK secret: from scripts/license-keys.mjs gen

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function signKey(payload, jwk) {
  const key = await crypto.subtle.importKey("jwk", JSON.parse(jwk), { name: "Ed25519" }, false, ["sign"]);
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  const sig = await crypto.subtle.sign({ name: "Ed25519" }, key, bytes);
  return `SWIPEOUT-${b64url(bytes)}.${b64url(sig)}`;
}

async function license(url, env) {
  // checkout_id comes from the thanks redirect; order_id is for recovery (shown in the Polar receipt and customer portal)
  const orderId = (url.searchParams.get("order_id") || "").trim();
  const id = orderId || url.searchParams.get("checkout_id") || "";
  if (!/^[A-Za-z0-9_-]{8,80}$/.test(id)) return json({ error: orderId ? "That doesn't look like an order ID." : "This link is missing its checkout id." }, 400);
  if (!env.POLAR_ACCESS_TOKEN || !env.LICENSE_PRIVATE_JWK) return json({ error: "Checkout isn't set up yet." }, 503);
  const api = env.POLAR_API || "https://api.polar.sh";
  if (orderId) return fromOrder(api, orderId, env);
  let res;
  try {
    res = await fetch(`${api}/v1/checkouts/${id}`, { headers: { Authorization: `Bearer ${env.POLAR_ACCESS_TOKEN}`, Accept: "application/json" } });
  } catch {
    return json({ error: "Couldn't reach the payment provider. Reload in a minute." }, 502);
  }
  if (res.status === 404) return json({ error: "No checkout with that id." }, 404);
  if (!res.ok) return json({ error: "Couldn't reach the payment provider. Reload in a minute." }, 502);
  const c = await res.json();
  if (c.status !== "succeeded") {
    const done = c.status === "expired" || c.status === "failed";
    return json(done ? { error: "That checkout wasn't paid." } : { pending: true, status: c.status }, done ? 402 : 202);
  }
  if (env.POLAR_PRODUCT_ID && c.product_id !== env.POLAR_PRODUCT_ID) return json({ error: "That checkout was for a different product." }, 400);
  const email = c.customer_email || "";
  const key = await signKey({ v: 1, id: c.id, email, iat: Math.floor(Date.now() / 1000) }, env.LICENSE_PRIVATE_JWK);
  return json({ key, email });
}

async function fromOrder(api, id, env) {
  let res;
  try {
    res = await fetch(`${api}/v1/orders/${id}`, { headers: { Authorization: `Bearer ${env.POLAR_ACCESS_TOKEN}`, Accept: "application/json" } });
  } catch {
    return json({ error: "Couldn't reach the payment provider. Try again in a minute." }, 502);
  }
  if (res.status === 404 || res.status === 422) return json({ error: "No order with that ID." }, 404);
  if (!res.ok) return json({ error: "Couldn't reach the payment provider. Try again in a minute." }, 502);
  const o = await res.json();
  if (!o.paid || o.status === "refunded") return json({ error: "That order isn't paid, or was refunded." }, 402);
  if (env.POLAR_PRODUCT_ID && o.product_id !== env.POLAR_PRODUCT_ID) return json({ error: "That order was for a different product." }, 400);
  const email = (o.customer && o.customer.email) || "";
  const key = await signKey({ v: 1, id: o.checkout_id || o.id, email, iat: Math.floor(Date.now() / 1000) }, env.LICENSE_PRIVATE_JWK);
  return json({ key, email });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/buy") {
      if (!env.POLAR_CHECKOUT_URL) return new Response("Checkout isn't open yet.", { status: 503 });
      return Response.redirect(env.POLAR_CHECKOUT_URL, 302);
    }
    if (url.pathname === "/api/license" && req.method === "GET") return license(url, env);
    if (url.pathname === "/key" || url.pathname === "/key/") return env.ASSETS.fetch(new Request(new URL("/thanks/", url), req));
    return env.ASSETS.fetch(req);
  },
};
