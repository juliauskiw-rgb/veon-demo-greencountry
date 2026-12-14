// Page interactions: tabs with a sliding marker, channel dialog, mobile menu, sticky header shadow, mobile call bar.
// Everything works as plain HTML without this script (panels stacked, CTAs are anchors to #contacts).
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Tabs (WAI-ARIA tabs pattern, automatic activation) */
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((group) => {
  const list = group.querySelector<HTMLElement>("[role=tablist]");
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const ind = list.querySelector<HTMLElement>(".tabs__ind");
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || ""));

  const place = (tab: HTMLElement) => {
    if (!ind) return;
    const base = tabs[0];
    const sx = tab.offsetWidth / base.offsetWidth;
    const sy = tab.offsetHeight / base.offsetHeight;
    ind.style.width = `${base.offsetWidth}px`;
    ind.style.height = `${base.offsetHeight}px`;
    ind.style.transform = `translate(${tab.offsetLeft - base.offsetLeft}px, ${tab.offsetTop - base.offsetTop}px) scale(${sx}, ${sy})`;
    ind.style.left = `${base.offsetLeft}px`;
    ind.style.top = `${base.offsetTop}px`;
  };

  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (!p) return;
      p.hidden = !on;
      if (on) {
        p.classList.remove("is-entering");
        if (!reduce) { void p.offsetWidth; p.classList.add("is-entering"); }
      }
    });
    place(tabs[i]);
    if (focus) tabs[i].focus();
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const last = tabs.length - 1;
      let n = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = i === last ? 0 : i + 1;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = i === 0 ? last : i - 1;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = last;
      if (n >= 0) { e.preventDefault(); select(n, true); }
    });
  });

  group.classList.add("tabs-ready");
  select(0);
  requestAnimationFrame(() => ind?.classList.add("is-ready"));
  window.addEventListener("resize", () => {
    const cur = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    place(tabs[cur < 0 ? 0 : cur]);
  });
  document.fonts?.ready.then(() => {
    const cur = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    place(tabs[cur < 0 ? 0 : cur]);
  });
});

/* Channel dialog */
const dialog = document.querySelector<HTMLDialogElement>("[data-channels-dialog]");
let opener: HTMLElement | null = null;
if (dialog && typeof dialog.showModal === "function") {
  document.querySelectorAll<HTMLAnchorElement>("[data-channels]").forEach((a) => {
    a.setAttribute("aria-haspopup", "dialog");
    a.addEventListener("click", (e) => {
      e.preventDefault();
      opener = a;
      menu?.removeAttribute("open");
      dialog.showModal();
    });
  });
  dialog.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t === dialog || t.closest("[data-close]")) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("has-dialog");
    opener?.focus({ preventScroll: true });
  });
  new MutationObserver(() => {
    document.documentElement.classList.toggle("has-dialog", dialog.open);
  }).observe(dialog, { attributes: true, attributeFilter: ["open"] });
}

/* Mobile menu (<details>): close on link click and Escape */
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("[data-menu-link], a[href^='tel:'], a[href^='https:']").forEach((a) => a.addEventListener("click", () => menu.removeAttribute("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.removeAttribute("open"); menu.querySelector("summary")?.focus(); }
  });
  menu.addEventListener("toggle", () => document.documentElement.classList.toggle("menu-open", menu.open));
}

/* Header shadow after scroll; call bar after the first screen */
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const contacts = document.getElementById("contacts");
if ("IntersectionObserver" in window) {
  const sentinel = document.createElement("div");
  sentinel.style.cssText = "position:absolute;top:0;height:8px;width:1px;";
  sentinel.setAttribute("aria-hidden", "true");
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header?.classList.toggle("is-scrolled", !e.isIntersecting)).observe(sentinel);

  let pastHero = false;
  let atContacts = false;
  const sync = () => bar?.classList.toggle("is-shown", pastHero && !atContacts);
  if (hero) new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); }).observe(hero);
  if (contacts) new IntersectionObserver(([e]) => { atContacts = e.isIntersecting; sync(); }, { threshold: 0.2 }).observe(contacts);
  document.documentElement.classList.add("callbar-auto");
}
