// IMPORTANT: Replace this with your real business/editorial email before publishing.
const EDITOR_EMAIL = "YOUR-EMAIL@example.com";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("guestForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  if (EDITOR_EMAIL === "YOUR-EMAIL@example.com") {
    document.querySelector(".form-status").textContent =
      "Demo only: first replace YOUR-EMAIL@example.com in script.js with your real email address.";
    return;
  }
  const subject = encodeURIComponent("Guest post pitch: " + data.get("topic"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\\nEmail: " + data.get("email") +
    "\\nTopic: " + data.get("topic") + "\\n\\nArticle idea:\\n" + data.get("idea")
  );
  window.location.href = "mailto:" + EDITOR_EMAIL + "?subject=" + subject + "&body=" + body;
});
