
// ===================================
// MACPOINT TECHNOLOGIES
// Website JavaScript
// ===================================

// IMPORTANT:
// WhatsApp number must be in international format.
// Confirm the correct country code and number before publishing.
const WHATSAPP_NUMBER = "71547144048";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  const icon = menuToggle.querySelector("i");

  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");

    const icon = menuToggle.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

// WhatsApp link generator
function openWhatsApp(message) {
  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

// All WhatsApp buttons
document.querySelectorAll(".whatsapp-link").forEach(button => {
  button.addEventListener("click", function(event) {
    event.preventDefault();

    openWhatsApp(
      "Hello MacPoint Technologies! I want to know more about your Apple products and services."
    );
  });
});

// Product enquiry buttons
document.querySelectorAll(".enquire").forEach(button => {
  button.addEventListener("click", function() {
    const product = this.dataset.product;

    openWhatsApp(
      `Hello MacPoint Technologies! I am interested in ${product}. Please share details and pricing.`
    );
  });
});

// Dynamic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
