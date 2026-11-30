// The phone menu, and a hairline under the header once the page scrolls.
const bar = document.querySelector("[data-menu]");
const button = bar?.querySelector(".menu-btn");

function setOpen(open) {
  bar.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
  button.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Menu";
}

button?.addEventListener("click", () => setOpen(!bar.classList.contains("open")));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bar?.classList.contains("open")) {
    setOpen(false);
    button.focus();
  }
});
bar?.querySelectorAll(".site-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

const onScroll = () => bar?.classList.toggle("scrolled", window.scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
