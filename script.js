// Replace with your WhatsApp number (Country code + number, no + or spaces)
const WHATSAPP_NUMBER = "923015704306";

// Handle all WhatsApp buttons
document.querySelectorAll(".wa-btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const message = button.getAttribute("data-msg") || "Hi! I visited your website.";
    const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
