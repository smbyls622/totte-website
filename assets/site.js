const config = window.totteConfig;

for (const placeholder of document.querySelectorAll("[data-contact]")) {
  const email = config?.[placeholder.dataset.contact]?.trim();
  if (!email) continue;

  const link = document.createElement("a");
  link.href = "mailto:" + email;
  link.textContent = email;
  placeholder.replaceChildren(link);
}

function storeUrl(store) {
  const url = config?.[store]?.trim();
  return url?.startsWith("https://") ? url : null;
}

if (storeUrl("appStore") || storeUrl("googlePlay")) {
  for (const badge of document.querySelectorAll("[data-release-status]")) {
    badge.textContent = "配信中";
  }
}

const enabledStores = [];
for (const placeholder of document.querySelectorAll("[data-store]")) {
  const url = storeUrl(placeholder.dataset.store);
  if (!url) continue;

  const link = document.createElement("a");
  link.href = url;
  link.textContent = placeholder.textContent;
  enabledStores.push(link.textContent);
  placeholder.replaceWith(link);
}

if (enabledStores.length) {
  document.querySelector("#store-status").textContent =
    enabledStores.join("・") + "で配信中です。";
}
