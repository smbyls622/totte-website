const config = window.totteConfig;

for (const placeholder of document.querySelectorAll("[data-contact]")) {
  const email = config?.[placeholder.dataset.contact]?.trim();
  if (!email) continue;

  const link = document.createElement("a");
  link.href = "mailto:" + email;
  link.textContent = email;
  placeholder.replaceChildren(link);
}

const enabledStores = [];
for (const placeholder of document.querySelectorAll("[data-store]")) {
  const url = config?.[placeholder.dataset.store]?.trim();
  if (!url?.startsWith("https://")) continue;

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
