// After checkout the payment page sends buyers to /thanks?checkout_id=...;
// the Worker checks the payment and signs a key for it.
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const id = params.get("checkout_id") || "";
const orderId = params.get("order_id") || "";

async function fetchKey(tries = 0) {
  if (!id && !orderId) { $("recover").hidden = false; return fail("Lost your key? Paste the order ID from your Polar receipt email below and you'll get it again."); }
  let res, data;
  try {
    const q = orderId ? "order_id=" + encodeURIComponent(orderId) : "checkout_id=" + encodeURIComponent(id);
    res = await fetch("/api/license?" + q, { cache: "no-store" });
    data = await res.json();
  } catch {
    return fail("Couldn't reach the server. Reload this page in a minute.");
  }
  if (res.status === 202 && tries < 15) {
    setTimeout(() => fetchKey(tries + 1), 2000);
    return;
  }
  if (!res.ok || !data.key) return fail(data.error || "The payment hasn't gone through yet. Reload this page in a minute.");
  await window.swipeoutLicense.save(data.key);
  window.swipeoutTrack && window.swipeoutTrack(orderId ? "key recovered" : "purchase completed");
  $("thanksTitle").textContent = "Thanks. Here's your key";
  $("thanksLead").textContent = data.email ? `Bought with ${data.email}. One key works in the Windows app and in the browser.` : "One key works in the Windows app and in the browser.";
  $("keyText").textContent = data.key;
  $("keyBox").hidden = false;
  $("thanksSteps").hidden = false;
}

function fail(msg) {
  window.swipeoutTrack && window.swipeoutTrack("key page error", { recovery: !!orderId });
  $("thanksTitle").textContent = "No key yet";
  $("thanksLead").textContent = msg;
}

$("copyKey").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("keyText").textContent);
  $("copyKey").textContent = "Copied";
});

fetchKey();

$("recover").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("orderInput").value.trim();
  if (v) location.search = "?order_id=" + encodeURIComponent(v);
});
