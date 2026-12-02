// Add your real business email below before publishing.
const BUSINESS_EMAIL = "REPLACE_WITH_YOUR_BUSINESS_EMAIL";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  if (BUSINESS_EMAIL === "REPLACE_WITH_YOUR_BUSINESS_EMAIL") {
    alert("The website is ready, but the business email has not been added yet. Open script.js and replace BUSINESS_EMAIL with your real business email.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("ZENITH Digital enquiry — " + data.get("service"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nReply contact: " + data.get("reply") +
    "\nService: " + data.get("service") + "\n\nMessage:\n" + data.get("message")
  );
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
