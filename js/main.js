// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn?.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

const modal = document.getElementById("inquiryModal");
const openBtn = document.getElementById("openModal");
const openBtnMobile = document.getElementById("openModalMobile");
const closeBtn = document.getElementById("closeModal");

openBtn?.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
});

openBtnMobile?.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
});

closeBtn?.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});


const faqToggles = document.querySelectorAll(".faq-toggle");

faqToggles.forEach(toggle => {
  toggle.addEventListener("click", () => {

    const content = toggle.nextElementSibling;
    const icon = toggle.querySelector("i");

    // Close others (optional)
    document.querySelectorAll(".faq-content").forEach(c => {
      if (c !== content) c.classList.add("hidden");
    });

    document.querySelectorAll(".faq-toggle i").forEach(i => {
      if (i !== icon) i.classList.remove("fa-minus");
      if (i !== icon) i.classList.add("fa-plus");
    });

    // Toggle current
    content.classList.toggle("hidden");

    icon.classList.toggle("fa-plus");
    icon.classList.toggle("fa-minus");
  });
});