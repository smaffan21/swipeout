// After checkout the payment page sends buyers to /thanks?checkout_id=...;
// the Worker checks the payment and signs a key for it.
const $ = (id) => document.getElementById(id);
const id = new URLSearchParams(location.search).get("checkout_id") || "";

async function fetchKey(tries = 0) {
  if (!id) return fail("This page needs the link from your checkout. Check your receipt email.");
  let res, data;
  try {
    res = await fetch("/api/license?checkout_id=" + encodeURIComponent(id), { cache: "no-store" });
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
  $("thanksTitle").textContent = "Thanks. Here's your key";
  $("thanksLead").textContent = data.email ? `Bought with ${data.email}. One key works in the Windows app and in the browser.` : "One key works in the Windows app and in the browser.";
  $("keyText").textContent = data.key;
  $("keyBox").hidden = false;
  $("thanksSteps").hidden = false;
}

function fail(msg) {
  $("thanksTitle").textContent = "No key yet";
  $("thanksLead").textContent = msg;
}

$("copyKey").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("keyText").textContent);
  $("copyKey").textContent = "Copied";
});

fetchKey();
