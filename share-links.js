const canonicalPage = document.querySelector('link[rel="canonical"]').href;

for (const control of document.querySelectorAll("[data-share-control]")) {
  const link = control.querySelector("[data-share-link]");
  const button = control.querySelector("[data-share-copy]");
  const feedback = control.querySelector("[data-share-feedback]");
  const address = control.querySelector("[data-share-address]");
  const url = new URL(link.getAttribute("href"), canonicalPage).href;

  address.value = url;
  button.addEventListener("click", async () => {
    feedback.textContent = "";
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      address.hidden = false;
      address.focus();
      address.select();
      feedback.textContent = "Адрес выделен для копирования.";
      return;
    }
    address.hidden = true;
    feedback.textContent = "Ссылка скопирована.";
  });

  link.hidden = true;
  button.hidden = false;
}
