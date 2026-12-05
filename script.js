// TechWorld Official WhatsApp Number
const WHATSAPP_NUMBER = "923015704306";

// Handle all WhatsApp buttons across the website
document.querySelectorAll(".wa-btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const message = button.getAttribute("data-msg") || "Hi TechWorld! I visited your website.";
    const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}
