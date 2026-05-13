function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setActivePane(root, name) {
  const panes = root.querySelectorAll("[data-pane]");
  panes.forEach((p) => {
    p.dataset.active = p.dataset.pane === name ? "true" : "false";
  });

  const tabs = root.querySelectorAll("[data-tab]");
  tabs.forEach((t) => {
    t.setAttribute("aria-selected", t.dataset.tab === name ? "true" : "false");
  });
}

function hydrateExample(card) {
  const tpl = card.querySelector("template[data-example]");
  if (!tpl) return;

  const raw = tpl.innerHTML.trim();

  const codeEl = card.querySelector("[data-code]");
  if (codeEl) codeEl.innerHTML = escapeHtml(raw);

  const iframe = card.querySelector("iframe[data-preview]");
  if (iframe) iframe.srcdoc = raw;

  const copyBtn = card.querySelector("[data-copy]");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(raw);
        copyBtn.textContent = "Skopiowano";
        window.setTimeout(() => (copyBtn.textContent = "Kopiuj kod"), 1200);
      } catch {
        copyBtn.textContent = "Nie można skopiować";
        window.setTimeout(() => (copyBtn.textContent = "Kopiuj kod"), 1400);
      }
    });
  }

  const tabButtons = card.querySelectorAll("[data-tab]");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => setActivePane(card, btn.dataset.tab));
  });

  setActivePane(card, "preview");
}

function setupMobileNav() {
  const btn = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = nav.dataset.open === "true";
    nav.dataset.open = isOpen ? "false" : "true";
    btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();
  document.querySelectorAll("[data-example-card]").forEach(hydrateExample);
});

