const config = window.totteConfig;

for (const placeholder of document.querySelectorAll("[data-contact]")) {
  const email = config?.[placeholder.dataset.contact]?.trim();
  if (!email) continue;

  const link = document.createElement("a");
  link.href = "mailto:" + email;
  link.textContent = email;
  placeholder.replaceChildren(link);
}
