const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    products.forEach((product) => {
      product.classList.toggle("hidden", category !== "all" && product.dataset.category !== category);
    });
  });
});

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    const message = `Hello Ausasious Luxe, I would like to order ${button.dataset.product} ($${button.dataset.price}).`;
    document.querySelector("#whatsappButton").href =
      `https://wa.me/971500000000?text=${encodeURIComponent(message)}`;
    document.querySelector("#whatsappButton").click();
  });
});
