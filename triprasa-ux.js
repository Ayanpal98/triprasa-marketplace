/* Triprasa shared navigation UX — no backend or tracking */
(() => {
  const nav = document.querySelector(".nav");
  const links = nav?.querySelector(".navlinks");
  if (!nav || !links || nav.querySelector(".mobile-menu-toggle")) return;
  if (!links.id) links.id = "triprasa-primary-navigation";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "mobile-menu-toggle";
  toggle.setAttribute("aria-controls", links.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<span class="menu-glyph" aria-hidden="true">☰</span><span class="menu-label">Menu</span>';
  const brand = nav.querySelector(".brand");
  if (brand) brand.insertAdjacentElement("afterend", toggle);
  else nav.insertBefore(toggle, links);
  const setOpen = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".menu-glyph").textContent = open ? "×" : "☰";
    toggle.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 760px)").matches && !nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 761px)").matches) setOpen(false);
  }, { passive: true });
  const markCurrent = () => {
    const currentHash = window.location.hash;
    links.querySelectorAll("a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const isCurrent = href.startsWith("#") && currentHash && href === currentHash;
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("hashchange", markCurrent);
  markCurrent();
})();
