const toggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const pageLinks = document.querySelectorAll("[data-nav-link]");
const currentPath = window.location.pathname.split("/").pop() || "index.html";

pageLinks.forEach((link) => {
  const href = link.getAttribute("href");

  if (href === currentPath) {
    link.classList.add("current");
  }
});

const demoForm = document.querySelector("[data-demo-form]");

if (demoForm) {
  demoForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}
